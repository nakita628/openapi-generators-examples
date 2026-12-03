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

export function getAppsKey() {
  return ['apps'] as const
}

export function getAppsQueryKey(options: Parameters<typeof client.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps', keyArgs] as const
}

export function getAppsQueryOptions(options: Parameters<typeof client.apps.get>[0]) {
  return {
    queryKey: getAppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApps<
  TData = Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apps.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.get({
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

export function usePostApps<
  TError = Exclude<Awaited<ReturnType<typeof client.apps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.apps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.apps.post>[0]
            options?: Parameters<typeof client.apps.post>[1]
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
  const mutationDefaults = getPostAppsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsAppNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{app_name}', toValue(params)] as const
}

export function getAppsAppNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAppsAppNameMutationKey() {
  return ['apps', '/apps/{app_name}', 'DELETE'] as const
}

export function getDeleteAppsAppNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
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
      const { data, error } = await client.apps(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.apps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsAppNameMachinesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['machines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/{app_name}/machines', toValue(params), keyArgs] as const
}

export function getAppsAppNameMachinesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['machines']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameMachinesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .machines.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameMachines<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameMachinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['machines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameMachinesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .machines.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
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
      const { data, error } = await client.apps(toValue(params)).machines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['machines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMutationOptions<TError, TOnMutateResult>(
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

export function getAppsAppNameMachinesMachineIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
) {
  return [
    'apps',
    '/apps/{app_name}/machines/{machine_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppNameMachinesMachineIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameMachinesMachineIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameMachinesMachineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameMachinesMachineIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameMachinesMachineIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .machines(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppNameMachinesMachineId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppNameMachinesMachineIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .cordon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineIdCordon<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['cordon']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdCordonMutationOptions<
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

export function getAppsAppNameMachinesMachineIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
) {
  return [
    'apps',
    '/apps/{app_name}/machines/{machine_id}/events',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppNameMachinesMachineIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameMachinesMachineIdEventsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameMachinesMachineIdEvents<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameMachinesMachineIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameMachinesMachineIdEventsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .machines(toValue(params2))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .exec.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineIdExec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['exec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdExecMutationOptions<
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

export function getAppsAppNameMachinesMachineIdLeaseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
) {
  return [
    'apps',
    '/apps/{app_name}/machines/{machine_id}/lease',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppNameMachinesMachineIdLeaseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameMachinesMachineIdLeaseQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .lease.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameMachinesMachineIdLease<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameMachinesMachineIdLeaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameMachinesMachineIdLeaseQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .machines(toValue(params2))
          .lease.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .lease.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineIdLease<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdLeaseMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
        .apps(toValue(params))
        .machines(toValue(params2))
        .lease.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppNameMachinesMachineIdLease<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['lease']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppNameMachinesMachineIdLeaseMutationOptions<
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

export function getAppsAppNameMachinesMachineIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
) {
  return [
    'apps',
    '/apps/{app_name}/machines/{machine_id}/metadata',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppNameMachinesMachineIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameMachinesMachineIdMetadataQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameMachinesMachineIdMetadata<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameMachinesMachineIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameMachinesMachineIdMetadataQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .machines(toValue(params2))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>[0]
  >,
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
        .apps(toValue(params))
        .machines(toValue(params2))
        .metadata(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineIdMetadataKey<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdMetadataKeyMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>[0]
  >,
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
        .apps(toValue(params))
        .machines(toValue(params2))
        .metadata(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppNameMachinesMachineIdMetadataKey<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['metadata']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppNameMachinesMachineIdMetadataKeyMutationOptions<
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

export function getAppsAppNameMachinesMachineIdPsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{app_name}/machines/{machine_id}/ps',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppNameMachinesMachineIdPsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameMachinesMachineIdPsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .ps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameMachinesMachineIdPs<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameMachinesMachineIdPsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['ps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppNameMachinesMachineIdPsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .machines(toValue(params2))
          .ps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
        .apps(toValue(params))
        .machines(toValue(params2))
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineIdRestart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['restart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdRestartMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .signal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineIdSignal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['signal']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdSignalMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineIdStart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['start']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdStartMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['stop']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdStopMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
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
        .apps(toValue(params))
        .machines(toValue(params2))
        .uncordon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameMachinesMachineIdUncordon<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['uncordon']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameMachinesMachineIdUncordonMutationOptions<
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

export function getAppsAppNameMachinesMachineIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
) {
  return [
    'apps',
    '/apps/{app_name}/machines/{machine_id}/versions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppNameMachinesMachineIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameMachinesMachineIdVersionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameMachinesMachineIdVersions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameMachinesMachineIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['machines']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameMachinesMachineIdVersionsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .machines(toValue(params2))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppNameMachinesMachineIdWaitQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/{app_name}/machines/{machine_id}/wait',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsAppNameMachinesMachineIdWaitQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameMachinesMachineIdWaitQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .machines(toValue(params2))
        .wait.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameMachinesMachineIdWait<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['machines']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameMachinesMachineIdWaitQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['machines']>['wait']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsAppNameMachinesMachineIdWaitQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .machines(toValue(params2))
          .wait.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsAppNameVolumesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
) {
  return ['apps', '/apps/{app_name}/volumes', toValue(params)] as const
}

export function getAppsAppNameVolumesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.apps>['volumes']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameVolumesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .volumes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameVolumes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameVolumesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apps>['volumes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameVolumesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .volumes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>) {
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
      const { data, error } = await client.apps(toValue(params)).volumes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameVolumes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps>['volumes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameVolumesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppsAppNameVolumesVolumeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
) {
  return [
    'apps',
    '/apps/{app_name}/volumes/{volume_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppNameVolumesVolumeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameVolumesVolumeIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .volumes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameVolumesVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameVolumesVolumeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.apps>['volumes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameVolumesVolumeIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .volumes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .volumes(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameVolumesVolumeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameVolumesVolumeIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .volumes(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsAppNameVolumesVolumeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppsAppNameVolumesVolumeIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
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
      const { data, error } = await client
        .apps(toValue(params))
        .volumes(toValue(params2))
        .extend.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppsAppNameVolumesVolumeIdExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['extend']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppsAppNameVolumesVolumeIdExtendMutationOptions<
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

export function getAppsAppNameVolumesVolumeIdSnapshotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
) {
  return [
    'apps',
    '/apps/{app_name}/volumes/{volume_id}/snapshots',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAppsAppNameVolumesVolumeIdSnapshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAppsAppNameVolumesVolumeIdSnapshotsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .apps(toValue(params))
        .volumes(toValue(params2))
        .snapshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsAppNameVolumesVolumeIdSnapshots<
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsAppNameVolumesVolumeIdSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAppsAppNameVolumesVolumeIdSnapshotsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .apps(toValue(params))
          .volumes(toValue(params2))
          .snapshots.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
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
        .apps(toValue(params))
        .volumes(toValue(params2))
        .snapshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsAppNameVolumesVolumeIdSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apps>['volumes']>['snapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.apps>['volumes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppsAppNameVolumesVolumeIdSnapshotsMutationOptions<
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
