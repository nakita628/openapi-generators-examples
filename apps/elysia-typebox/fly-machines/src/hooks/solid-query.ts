import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAppsKey() {
  return ['apps'] as const
}

export function getAppsQueryKey(options: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function getAppsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(options: Parameters<typeof client.apps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsQueryKey>
  >({
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAppsMutationKey() {
  return ['apps', '/apps', 'POST'] as const
}

export function getPostAppsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.apps.post>[0]
      options?: Parameters<typeof client.apps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApps<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.apps.post>[0]
            options?: Parameters<typeof client.apps.post>[1]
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
    const mutationDefaults = getPostAppsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppNameQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{app_name}', params] as const
}

export function getAppsAppNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameQueryKey>
  >({
    queryKey: getAppsAppNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppsAppNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAppsAppNameMutationKey() {
  return ['apps', '/apps/{app_name}', 'DELETE'] as const
}

export function getDeleteAppsAppNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['delete']>[1]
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
    const mutationDefaults = getDeleteAppsAppNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppNameMachinesQueryKey(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['machines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{app_name}/machines', params, keyArgs] as const
}

export function getAppsAppNameMachinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['machines']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameMachinesQueryKey>
  >({
    queryKey: getAppsAppNameMachinesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .machines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameMachines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameMachinesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['machines']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameMachinesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppNameMachinesMutationKey() {
  return ['apps', '/apps/{app_name}/machines', 'POST'] as const
}

export function getPostAppsAppNameMachinesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apps>['machines']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['machines']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).machines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.apps>['machines']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['machines']['post']>[1]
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
    const mutationDefaults = getPostAppsAppNameMachinesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppNameMachinesMachineIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return ['apps', '/apps/{app_name}/machines/{machine_id}', params, params2] as const
}

export function getAppsAppNameMachinesMachineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameMachinesMachineIdQueryKey>
  >({
    queryKey: getAppsAppNameMachinesMachineIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameMachinesMachineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameMachinesMachineIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameMachinesMachineIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppNameMachinesMachineIdMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).machines(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['post']>[1]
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdMutationOptions<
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

export function getDeleteAppsAppNameMachinesMachineIdMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}', 'DELETE'] as const
}

export function getDeleteAppsAppNameMachinesMachineIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppNameMachinesMachineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).machines(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppNameMachinesMachineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['delete']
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
    const mutationDefaults = getDeleteAppsAppNameMachinesMachineIdMutationOptions<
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

export function getPostAppsAppNameMachinesMachineIdCordonMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/cordon', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdCordonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['cordon']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['cordon']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['cordon']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['cordon']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdCordonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).machines(params2).cordon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineIdCordon<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['cordon']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['cordon']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['cordon']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['cordon']['post']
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdCordonMutationOptions<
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

export function getAppsAppNameMachinesMachineIdEventsQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/events', params, params2] as const
}

export function getAppsAppNameMachinesMachineIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameMachinesMachineIdEventsQueryKey>
  >({
    queryKey: getAppsAppNameMachinesMachineIdEventsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameMachinesMachineIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameMachinesMachineIdEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameMachinesMachineIdEventsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppNameMachinesMachineIdExecMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/exec', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdExecMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['exec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['exec']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['exec']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['exec']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdExecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).machines(params2).exec.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineIdExec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['exec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['exec']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['exec']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['exec']['post']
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdExecMutationOptions<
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

export function getAppsAppNameMachinesMachineIdLeaseQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/lease', params, params2] as const
}

export function getAppsAppNameMachinesMachineIdLeaseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameMachinesMachineIdLeaseQueryKey>
  >({
    queryKey: getAppsAppNameMachinesMachineIdLeaseQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .lease.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameMachinesMachineIdLease<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameMachinesMachineIdLeaseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameMachinesMachineIdLeaseQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppNameMachinesMachineIdLeaseMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/lease', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdLeaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdLeaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).machines(params2).lease.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineIdLease<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['post']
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdLeaseMutationOptions<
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

export function getDeleteAppsAppNameMachinesMachineIdLeaseMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/lease', 'DELETE'] as const
}

export function getDeleteAppsAppNameMachinesMachineIdLeaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppNameMachinesMachineIdLeaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .lease.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppNameMachinesMachineIdLease<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['delete']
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
    const mutationDefaults = getDeleteAppsAppNameMachinesMachineIdLeaseMutationOptions<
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

export function getAppsAppNameMachinesMachineIdMetadataQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/metadata', params, params2] as const
}

export function getAppsAppNameMachinesMachineIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameMachinesMachineIdMetadataQueryKey>
  >({
    queryKey: getAppsAppNameMachinesMachineIdMetadataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameMachinesMachineIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameMachinesMachineIdMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameMachinesMachineIdMetadataQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppNameMachinesMachineIdMetadataKeyMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/metadata/{key}', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdMetadataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdMetadataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .metadata(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineIdMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['post']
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdMetadataKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAppsAppNameMachinesMachineIdMetadataKeyMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/metadata/{key}', 'DELETE'] as const
}

export function getDeleteAppsAppNameMachinesMachineIdMetadataKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppNameMachinesMachineIdMetadataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .metadata(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppNameMachinesMachineIdMetadataKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']
              >['delete']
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
    const mutationDefaults = getDeleteAppsAppNameMachinesMachineIdMetadataKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppNameMachinesMachineIdPsQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{app_name}/machines/{machine_id}/ps', params, params2, keyArgs] as const
}

export function getAppsAppNameMachinesMachineIdPsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameMachinesMachineIdPsQueryKey>
  >({
    queryKey: getAppsAppNameMachinesMachineIdPsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .ps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameMachinesMachineIdPs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameMachinesMachineIdPsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameMachinesMachineIdPsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppNameMachinesMachineIdRestartMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/restart', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdRestartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['restart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['restart']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['restart']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['restart']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineIdRestart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['restart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['restart']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['restart']['post']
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdRestartMutationOptions<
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

export function getPostAppsAppNameMachinesMachineIdSignalMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/signal', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdSignalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['signal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['signal']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['signal']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['signal']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdSignalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).machines(params2).signal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineIdSignal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['signal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['signal']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['signal']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['signal']['post']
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdSignalMutationOptions<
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

export function getPostAppsAppNameMachinesMachineIdStartMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/start', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['start']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).machines(params2).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineIdStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['start']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['start']['post']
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdStartMutationOptions<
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

export function getPostAppsAppNameMachinesMachineIdStopMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/stop', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['stop']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).machines(params2).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['stop']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['stop']['post']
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdStopMutationOptions<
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

export function getPostAppsAppNameMachinesMachineIdUncordonMutationKey() {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/uncordon', 'POST'] as const
}

export function getPostAppsAppNameMachinesMachineIdUncordonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['uncordon']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['uncordon']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['uncordon']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['machines']>['uncordon']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameMachinesMachineIdUncordonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .uncordon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameMachinesMachineIdUncordon<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['uncordon']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['uncordon']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['uncordon']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['machines']>['uncordon']['post']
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
    const mutationDefaults = getPostAppsAppNameMachinesMachineIdUncordonMutationOptions<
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

export function getAppsAppNameMachinesMachineIdVersionsQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
) {
  return ['apps', '/apps/{app_name}/machines/{machine_id}/versions', params, params2] as const
}

export function getAppsAppNameMachinesMachineIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameMachinesMachineIdVersionsQueryKey>
  >({
    queryKey: getAppsAppNameMachinesMachineIdVersionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameMachinesMachineIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameMachinesMachineIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameMachinesMachineIdVersionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppNameMachinesMachineIdWaitQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{app_name}/machines/{machine_id}/wait', params, params2, keyArgs] as const
}

export function getAppsAppNameMachinesMachineIdWaitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameMachinesMachineIdWaitQueryKey>
  >({
    queryKey: getAppsAppNameMachinesMachineIdWaitQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .machines(params2)
        .wait.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameMachinesMachineIdWait<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['machines']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameMachinesMachineIdWaitQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameMachinesMachineIdWaitQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsAppNameVolumesQueryKey(params: Parameters<typeof client.apps>[0]) {
  return ['apps', '/apps/{app_name}/volumes', params] as const
}

export function getAppsAppNameVolumesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  options?: Parameters<ReturnType<typeof client.apps>['volumes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameVolumesQueryKey>
  >({
    queryKey: getAppsAppNameVolumesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameVolumes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameVolumesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['volumes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameVolumesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppNameVolumesMutationKey() {
  return ['apps', '/apps/{app_name}/volumes', 'POST'] as const
}

export function getPostAppsAppNameVolumesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apps>['volumes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps>['volumes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).volumes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameVolumes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.apps>['volumes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps>['volumes']['post']>[1]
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
    const mutationDefaults = getPostAppsAppNameVolumesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsAppNameVolumesVolumeIdQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['volumes']>[0],
) {
  return ['apps', '/apps/{app_name}/volumes/{volume_id}', params, params2] as const
}

export function getAppsAppNameVolumesVolumeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['volumes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameVolumesVolumeIdQueryKey>
  >({
    queryKey: getAppsAppNameVolumesVolumeIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .volumes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameVolumesVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['volumes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameVolumesVolumeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameVolumesVolumeIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppNameVolumesVolumeIdMutationKey() {
  return ['apps', '/apps/{app_name}/volumes/{volume_id}', 'POST'] as const
}

export function getPostAppsAppNameVolumesVolumeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['volumes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameVolumesVolumeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).volumes(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameVolumesVolumeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['volumes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['post']>[1]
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
    const mutationDefaults = getPostAppsAppNameVolumesVolumeIdMutationOptions<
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

export function getDeleteAppsAppNameVolumesVolumeIdMutationKey() {
  return ['apps', '/apps/{app_name}/volumes/{volume_id}', 'DELETE'] as const
}

export function getDeleteAppsAppNameVolumesVolumeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['volumes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsAppNameVolumesVolumeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).volumes(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsAppNameVolumesVolumeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['volumes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['delete']>[1]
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
    const mutationDefaults = getDeleteAppsAppNameVolumesVolumeIdMutationOptions<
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

export function getPutAppsAppNameVolumesVolumeIdExtendMutationKey() {
  return ['apps', '/apps/{app_name}/volumes/{volume_id}/extend', 'PUT'] as const
}

export function getPutAppsAppNameVolumesVolumeIdExtendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['extend']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['volumes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['extend']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['extend']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['volumes']>['extend']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppsAppNameVolumesVolumeIdExtendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps(params).volumes(params2).extend.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAppsAppNameVolumesVolumeIdExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['extend']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['volumes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['extend']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apps>['volumes']>['extend']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['volumes']>['extend']['put']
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
    const mutationDefaults = getPutAppsAppNameVolumesVolumeIdExtendMutationOptions<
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

export function getAppsAppNameVolumesVolumeIdSnapshotsQueryKey(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['volumes']>[0],
) {
  return ['apps', '/apps/{app_name}/volumes/{volume_id}/snapshots', params, params2] as const
}

export function getAppsAppNameVolumesVolumeIdSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['volumes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsAppNameVolumesVolumeIdSnapshotsQueryKey>
  >({
    queryKey: getAppsAppNameVolumesVolumeIdSnapshotsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .apps(params)
        .volumes(params2)
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsAppNameVolumesVolumeIdSnapshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['volumes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsAppNameVolumesVolumeIdSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsAppNameVolumesVolumeIdSnapshotsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostAppsAppNameVolumesVolumeIdSnapshotsMutationKey() {
  return ['apps', '/apps/{app_name}/volumes/{volume_id}/snapshots', 'POST'] as const
}

export function getPostAppsAppNameVolumesVolumeIdSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apps>[0],
  params2: Parameters<ReturnType<typeof client.apps>['volumes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsAppNameVolumesVolumeIdSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .apps(params)
        .volumes(params2)
        .snapshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsAppNameVolumesVolumeIdSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps>[0],
  params2: () => Parameters<ReturnType<typeof client.apps>['volumes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['post']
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
    const mutationDefaults = getPostAppsAppNameVolumesVolumeIdSnapshotsMutationOptions<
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
