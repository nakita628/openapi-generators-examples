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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1FlagsQueryKey(options?: Parameters<typeof client.v1.flags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flags', keyArgs] as const
}

export function getV1FlagsQueryOptions(options?: Parameters<typeof client.v1.flags.get>[0]) {
  return {
    queryKey: getV1FlagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.flags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Flags<
  TData = Extract<Awaited<ReturnType<typeof client.v1.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.flags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.flags.get>>, { error: null }>['data'],
          ReturnType<typeof getV1FlagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.flags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FlagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.flags.get({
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

export function getV1ProjectsProjectInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project}/instances', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectInstancesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectInstancesMutationKey() {
  return ['v1', '/v1/projects/{project}/instances', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[1]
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectInstancesInstanceQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectInstancesInstanceQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProjectsProjectInstancesInstanceMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}', 'PUT'] as const
}

export function getPutV1ProjectsProjectInstancesInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsProjectInstancesInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']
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
  const mutationDefaults = getPutV1ProjectsProjectInstancesInstanceMutationOptions<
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

export function getDeleteV1ProjectsProjectInstancesInstanceMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectInstancesInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectInstancesInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectInstancesInstanceMutationOptions<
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

export function getPatchV1ProjectsProjectInstancesInstanceMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}', 'PATCH'] as const
}

export function getPatchV1ProjectsProjectInstancesInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ProjectsProjectInstancesInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']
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
  const mutationDefaults = getPatchV1ProjectsProjectInstancesInstanceMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceAddServerCaMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/addServerCa', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceAddServerCaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceAddServerCaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .addServerCa.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceAddServerCa<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['addServerCa']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceAddServerCaMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceBackupRunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/backupRuns',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceBackupRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceBackupRunsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .backupRuns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceBackupRuns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceBackupRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceBackupRunsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .backupRuns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectInstancesInstanceBackupRunsMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/backupRuns', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceBackupRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceBackupRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .backupRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceBackupRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceBackupRunsMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceBackupRunsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']>[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/backupRuns/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceBackupRunsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceBackupRunsIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .backupRuns(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceBackupRunsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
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
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceBackupRunsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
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
        getV1ProjectsProjectInstancesInstanceBackupRunsIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .backupRuns(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectInstancesInstanceBackupRunsIdMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/backupRuns/{id}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectInstancesInstanceBackupRunsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectInstancesInstanceBackupRunsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .backupRuns(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectInstancesInstanceBackupRunsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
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
  const mutationDefaults = getDeleteV1ProjectsProjectInstancesInstanceBackupRunsIdMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceCloneMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/clone', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceCloneMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceConnectSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/connectSettings',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceConnectSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceConnectSettingsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .connectSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceConnectSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['connectSettings']['get']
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
                  ReturnType<typeof client.v1.projects>['instances']
                >['connectSettings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceConnectSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceConnectSettingsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .connectSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectInstancesInstanceCreateEphemeralMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/createEphemeral', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceCreateEphemeralMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceCreateEphemeralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .createEphemeral.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceCreateEphemeral<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['createEphemeral']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['createEphemeral']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['createEphemeral']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceCreateEphemeralMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceDatabasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/databases',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceDatabasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceDatabasesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceDatabases<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceDatabasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceDatabasesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .databases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectInstancesInstanceDatabasesMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/databases', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceDatabasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceDatabasesMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceDatabasesDatabaseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/databases/{database}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceDatabasesDatabaseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceDatabasesDatabaseQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceDatabasesDatabase<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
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
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceDatabasesDatabaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceDatabasesDatabaseQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .databases(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/databases/{database}', 'PUT'] as const
}

export function getPutV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['put']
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
  const mutationDefaults = getPutV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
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

export function getDeleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/databases/{database}',
    'DELETE',
  ] as const
}

export function getDeleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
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
    getDeleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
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

export function getPatchV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/databases/{database}',
    'PATCH',
  ] as const
}

export function getPatchV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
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
    getPatchV1ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceDemoteMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/demote', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceDemoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceDemoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .demote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceDemote<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceDemoteMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceDemoteMasterMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/demoteMaster', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceDemoteMasterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceDemoteMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .demoteMaster.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceDemoteMaster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['demoteMaster']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceDemoteMasterMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceExportMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/export', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceExportMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceFailoverMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/failover', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceFailoverMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceFailoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .failover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceFailover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceFailoverMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/getDiskShrinkConfig',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getDiskShrinkConfig']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .getDiskShrinkConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getDiskShrinkConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getDiskShrinkConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['getDiskShrinkConfig']['get']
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
                  ReturnType<typeof client.v1.projects>['instances']
                >['getDiskShrinkConfig']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getDiskShrinkConfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .getDiskShrinkConfig.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/getLatestRecoveryTime',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getLatestRecoveryTime']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .getLatestRecoveryTime.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['getLatestRecoveryTime']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['getLatestRecoveryTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['getLatestRecoveryTime']['get']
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
                  ReturnType<typeof client.v1.projects>['instances']
                >['getLatestRecoveryTime']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getLatestRecoveryTime']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .getLatestRecoveryTime.get({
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

export function getPostV1ProjectsProjectInstancesInstanceImportMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/import', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceImportMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceListServerCasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/listServerCas',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceListServerCasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceListServerCasQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .listServerCas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceListServerCas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['listServerCas']['get']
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
                  ReturnType<typeof client.v1.projects>['instances']
                >['listServerCas']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceListServerCasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceListServerCasQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .listServerCas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectInstancesInstancePerformDiskShrinkMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/performDiskShrink', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstancePerformDiskShrinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['performDiskShrink']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['performDiskShrink']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['performDiskShrink']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['performDiskShrink']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstancePerformDiskShrinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .performDiskShrink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstancePerformDiskShrink<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['performDiskShrink']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['performDiskShrink']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['performDiskShrink']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['performDiskShrink']['post']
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
    getPostV1ProjectsProjectInstancesInstancePerformDiskShrinkMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstancePromoteReplicaMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/promoteReplica', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstancePromoteReplicaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstancePromoteReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .promoteReplica.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstancePromoteReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['promoteReplica']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['promoteReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['promoteReplica']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstancePromoteReplicaMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceReencryptMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/reencrypt', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceReencryptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceReencryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .reencrypt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceReencrypt<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceReencryptMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceRescheduleMaintenanceMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/rescheduleMaintenance',
    'POST',
  ] as const
}

export function getPostV1ProjectsProjectInstancesInstanceRescheduleMaintenanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['rescheduleMaintenance']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['rescheduleMaintenance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['rescheduleMaintenance']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['rescheduleMaintenance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceRescheduleMaintenanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .rescheduleMaintenance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceRescheduleMaintenance<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['rescheduleMaintenance']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['rescheduleMaintenance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['rescheduleMaintenance']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['rescheduleMaintenance']['post']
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
    getPostV1ProjectsProjectInstancesInstanceRescheduleMaintenanceMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceResetReplicaSizeMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/resetReplicaSize', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceResetReplicaSizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceResetReplicaSizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .resetReplicaSize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceResetReplicaSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['resetReplicaSize']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['resetReplicaSize']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['resetReplicaSize']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceResetReplicaSizeMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceResetSslConfigMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/resetSslConfig', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceResetSslConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceResetSslConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .resetSslConfig.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceResetSslConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['resetSslConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['resetSslConfig']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['resetSslConfig']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceResetSslConfigMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceRestartMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/restart', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceRestartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceRestart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceRestartMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceRestoreBackupMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/restoreBackup', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceRestoreBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceRestoreBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .restoreBackup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceRestoreBackup<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['restoreBackup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['restoreBackup']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['restoreBackup']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceRestoreBackupMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceRotateServerCaMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/rotateServerCa', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceRotateServerCaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceRotateServerCaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .rotateServerCa.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceRotateServerCa<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['rotateServerCa']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['rotateServerCa']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['rotateServerCa']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceRotateServerCaMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceSslCertsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/sslCerts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceSslCertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceSslCertsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .sslCerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceSslCerts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceSslCertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceSslCertsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .sslCerts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectInstancesInstanceSslCertsMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/sslCerts', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceSslCertsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceSslCertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .sslCerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceSslCerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceSslCertsMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']>[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .sslCerts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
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
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .sslCerts(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    'DELETE',
  ] as const
}

export function getDeleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .sslCerts(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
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
    getDeleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceStartExternalSyncMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/startExternalSync', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceStartExternalSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startExternalSync']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['startExternalSync']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startExternalSync']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startExternalSync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceStartExternalSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .startExternalSync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceStartExternalSync<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startExternalSync']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['startExternalSync']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['startExternalSync']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['startExternalSync']['post']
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
    getPostV1ProjectsProjectInstancesInstanceStartExternalSyncMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceStartReplicaMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/startReplica', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceStartReplicaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceStartReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .startReplica.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceStartReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['startReplica']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceStartReplicaMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceStopReplicaMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/stopReplica', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceStopReplicaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceStopReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .stopReplica.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceStopReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['stopReplica']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceStopReplicaMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceSwitchoverMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/switchover', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceSwitchoverMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceSwitchoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .switchover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceSwitchover<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceSwitchoverMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceTruncateLogMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/truncateLog', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceTruncateLogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceTruncateLogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .truncateLog.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceTruncateLog<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['truncateLog']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceTruncateLogMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/users',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectInstancesInstanceUsersQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceUsers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectInstancesInstanceUsersQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProjectsProjectInstancesInstanceUsersMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/users', 'PUT'] as const
}

export function getPutV1ProjectsProjectInstancesInstanceUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsProjectInstancesInstanceUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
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
  const mutationDefaults = getPutV1ProjectsProjectInstancesInstanceUsersMutationOptions<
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

export function getPostV1ProjectsProjectInstancesInstanceUsersMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/users', 'POST'] as const
}

export function getPostV1ProjectsProjectInstancesInstanceUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectInstancesInstanceUsersMutationOptions<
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

export function getDeleteV1ProjectsProjectInstancesInstanceUsersMutationKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/users', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectInstancesInstanceUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectInstancesInstanceUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectInstancesInstanceUsersMutationOptions<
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

export function getV1ProjectsProjectInstancesInstanceUsersNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/users/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV1ProjectsProjectInstancesInstanceUsersNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectInstancesInstanceUsersNameQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .users(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectInstancesInstanceUsersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']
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
                  ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectInstancesInstanceUsersNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectInstancesInstanceUsersNameQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .instances(toValue(params2))
          .users(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsMutationKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/verifyExternalSyncSettings',
    'POST',
  ] as const
}

export function getPostV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['verifyExternalSyncSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .instances(toValue(params2))
        .verifyExternalSyncSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.projects>['instances']
                >['verifyExternalSyncSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['verifyExternalSyncSettings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['verifyExternalSyncSettings']['post']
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
    getPostV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsMutationOptions<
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

export function getV1ProjectsProjectOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project}/operations', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectOperationsOperationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['operations']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project}/operations/{operation}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectOperationsOperationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['operations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectOperationsOperationQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .operations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectOperationsOperation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['operations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectOperationsOperationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectOperationsOperationQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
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

export function getPostV1ProjectsProjectOperationsOperationCancelMutationKey() {
  return ['v1', '/v1/projects/{project}/operations/{operation}/cancel', 'POST'] as const
}

export function getPostV1ProjectsProjectOperationsOperationCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['operations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectOperationsOperationCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .operations(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectOperationsOperationCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['operations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectOperationsOperationCancelMutationOptions<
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

export function getV1ProjectsProjectTiersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{project}/tiers', toValue(params)] as const
}

export function getV1ProjectsProjectTiersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['tiers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectTiersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .tiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectTiers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectTiersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['tiers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectTiersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .tiers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
