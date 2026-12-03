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

export function getSqlKey() {
  return ['sql'] as const
}

export function getSqlV1beta4FlagsQueryKey(
  options?: Parameters<typeof client.sql.v1beta4.flags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sql', '/sql/v1beta4/flags', keyArgs] as const
}

export function getSqlV1beta4FlagsQueryOptions(
  options?: Parameters<typeof client.sql.v1beta4.flags.get>[0],
) {
  return {
    queryKey: getSqlV1beta4FlagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4.flags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4Flags<
  TData = Extract<
    Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4FlagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sql.v1beta4.flags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSqlV1beta4FlagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4.flags.get({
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

export function getSqlV1beta4ProjectsProjectInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sql', '/sql/v1beta4/projects/{project}/instances', toValue(params), keyArgs] as const
}

export function getSqlV1beta4ProjectsProjectInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getSqlV1beta4ProjectsProjectInstancesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectInstancesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
          .projects(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSqlV1beta4ProjectsProjectInstancesMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']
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
  const mutationDefaults = getPostSqlV1beta4ProjectsProjectInstancesMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstance<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectInstancesInstanceQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPutSqlV1beta4ProjectsProjectInstancesInstanceMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}', 'PUT'] as const
}

export function getPutSqlV1beta4ProjectsProjectInstancesInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSqlV1beta4ProjectsProjectInstancesInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSqlV1beta4ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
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
  const mutationDefaults = getPutSqlV1beta4ProjectsProjectInstancesInstanceMutationOptions<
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}', 'DELETE'] as const
}

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSqlV1beta4ProjectsProjectInstancesInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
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
  const mutationDefaults = getDeleteSqlV1beta4ProjectsProjectInstancesInstanceMutationOptions<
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

export function getPatchSqlV1beta4ProjectsProjectInstancesInstanceMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}', 'PATCH'] as const
}

export function getPatchSqlV1beta4ProjectsProjectInstancesInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSqlV1beta4ProjectsProjectInstancesInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSqlV1beta4ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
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
  const mutationDefaults = getPatchSqlV1beta4ProjectsProjectInstancesInstanceMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceAddServerCaMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/addServerCa',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceAddServerCaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['addServerCa']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['addServerCa']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['addServerCa']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['addServerCa']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceAddServerCaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .addServerCa.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceAddServerCa<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['addServerCa']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['addServerCa']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['addServerCa']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['addServerCa']['post']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceAddServerCaMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .backupRuns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceBackupRuns<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['backupRuns']['get']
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
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['backupRuns']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['backupRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['backupRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['backupRuns']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['backupRuns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .backupRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceBackupRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['backupRuns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['backupRuns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['backupRuns']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['backupRuns']['post']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
    >[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .backupRuns(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['backupRuns']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['backupRuns']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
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
        getSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}',
    'DELETE',
  ] as const
}

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .backupRuns(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['backupRuns']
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
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['backupRuns']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['backupRuns']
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
    getDeleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceCloneMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/clone', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['clone']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['clone']['post']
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
  const mutationDefaults = getPostSqlV1beta4ProjectsProjectInstancesInstanceCloneMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.sql.v1beta4.projects>['instances']
    >['connectSettings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/connectSettings',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.sql.v1beta4.projects>['instances']
    >['connectSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .connectSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceConnectSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['connectSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['connectSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['connectSettings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.sql.v1beta4.projects>['instances']
      >['connectSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeralMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/createEphemeral',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeralMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['createEphemeral']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['createEphemeral']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['createEphemeral']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['createEphemeral']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .createEphemeral.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeral<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['createEphemeral']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['createEphemeral']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['createEphemeral']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
  const mutationDefaults =
    getPostSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeralMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceDatabases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['databases']['get']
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
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['databases']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceDatabasesMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/databases', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceDatabasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['databases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['databases']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['databases']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['databases']['post']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceDatabasesMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
    >[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['databases']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['databases']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
        getSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPutSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
    'PUT',
  ] as const
}

export function getPutSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['databases']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
  const mutationDefaults =
    getPutSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
    'DELETE',
  ] as const
}

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['databases']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
    getDeleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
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

export function getPatchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
    'PATCH',
  ] as const
}

export function getPatchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .databases(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['databases']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
    getPatchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceDemoteMasterMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/demoteMaster',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceDemoteMasterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['demoteMaster']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['demoteMaster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['demoteMaster']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['demoteMaster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceDemoteMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .demoteMaster.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceDemoteMaster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['demoteMaster']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['demoteMaster']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['demoteMaster']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['demoteMaster']['post']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceDemoteMasterMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceExportMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/export', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['export']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['export']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['export']['post']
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
  const mutationDefaults = getPostSqlV1beta4ProjectsProjectInstancesInstanceExportMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceFailoverMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/failover', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceFailoverMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['failover']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['failover']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['failover']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['failover']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceFailoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .failover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceFailover<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['failover']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['failover']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['failover']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['failover']['post']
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
  const mutationDefaults = getPostSqlV1beta4ProjectsProjectInstancesInstanceFailoverMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/getDiskShrinkConfig',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.sql.v1beta4.projects>['instances']
    >['getDiskShrinkConfig']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .getDiskShrinkConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['getDiskShrinkConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['getDiskShrinkConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['getDiskShrinkConfig']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.sql.v1beta4.projects>['instances']
      >['getDiskShrinkConfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceImportMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/import', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceImport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['import']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['import']['post']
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
  const mutationDefaults = getPostSqlV1beta4ProjectsProjectInstancesInstanceImportMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceListServerCasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/listServerCas',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceListServerCasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['listServerCas']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceListServerCasQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .listServerCas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceListServerCas<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['listServerCas']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['listServerCas']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['listServerCas']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceListServerCasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.sql.v1beta4.projects>['instances']
      >['listServerCas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectInstancesInstanceListServerCasQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrinkMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/performDiskShrink',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['performDiskShrink']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['performDiskShrink']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['performDiskShrink']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['performDiskShrink']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .performDiskShrink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrink<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['performDiskShrink']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['performDiskShrink']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['performDiskShrink']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrinkMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstancePromoteReplicaMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/promoteReplica',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstancePromoteReplicaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['promoteReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['promoteReplica']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['promoteReplica']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['promoteReplica']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstancePromoteReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .promoteReplica.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstancePromoteReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['promoteReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['promoteReplica']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['promoteReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
  const mutationDefaults =
    getPostSqlV1beta4ProjectsProjectInstancesInstancePromoteReplicaMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenanceMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/rescheduleMaintenance',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rescheduleMaintenance']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['rescheduleMaintenance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rescheduleMaintenance']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rescheduleMaintenance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .rescheduleMaintenance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenance<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rescheduleMaintenance']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['rescheduleMaintenance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['rescheduleMaintenance']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenanceMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSizeMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/resetReplicaSize',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetReplicaSize']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetReplicaSize']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetReplicaSize']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetReplicaSize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .resetReplicaSize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetReplicaSize']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['resetReplicaSize']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['resetReplicaSize']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
  const mutationDefaults =
    getPostSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSizeMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfigMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/resetSslConfig',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetSslConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetSslConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetSslConfig']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetSslConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .resetSslConfig.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetSslConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['resetSslConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['resetSslConfig']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
  const mutationDefaults =
    getPostSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfigMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRestartMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/restart', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRestartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceRestart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['restart']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['restart']['post']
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
  const mutationDefaults = getPostSqlV1beta4ProjectsProjectInstancesInstanceRestartMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackupMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/restoreBackup',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['restoreBackup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['restoreBackup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['restoreBackup']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['restoreBackup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .restoreBackup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackup<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['restoreBackup']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['restoreBackup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['restoreBackup']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
  const mutationDefaults =
    getPostSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackupMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCaMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/rotateServerCa',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rotateServerCa']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['rotateServerCa']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rotateServerCa']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rotateServerCa']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .rotateServerCa.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCa<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rotateServerCa']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['rotateServerCa']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['rotateServerCa']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
  const mutationDefaults =
    getPostSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCaMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .sslCerts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceSslCerts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['sslCerts']['get']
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
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['sslCerts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceSslCertsMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceSslCertsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['sslCerts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceSslCertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .sslCerts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceSslCerts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['sslCerts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['sslCerts']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['sslCerts']['post']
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
  const mutationDefaults = getPostSqlV1beta4ProjectsProjectInstancesInstanceSslCertsMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
    >[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .sslCerts(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['sslCerts']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['sslCerts']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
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
        getSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    'DELETE',
  ] as const
}

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .sslCerts(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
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
                    ReturnType<typeof client.sql.v1beta4.projects>['instances']
                  >['sslCerts']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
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
    getDeleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSyncMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/startExternalSync',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startExternalSync']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['startExternalSync']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startExternalSync']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startExternalSync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .startExternalSync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSync<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startExternalSync']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['startExternalSync']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['startExternalSync']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSyncMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceStartReplicaMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/startReplica',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceStartReplicaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['startReplica']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startReplica']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startReplica']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceStartReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .startReplica.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceStartReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['startReplica']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['startReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['startReplica']['post']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceStartReplicaMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceStopReplicaMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/stopReplica',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceStopReplicaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['stopReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['stopReplica']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['stopReplica']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['stopReplica']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceStopReplicaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .stopReplica.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceStopReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['stopReplica']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['stopReplica']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['stopReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['stopReplica']['post']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceStopReplicaMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceTruncateLogMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/truncateLog',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceTruncateLogMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['truncateLog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['truncateLog']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['truncateLog']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['truncateLog']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceTruncateLogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .truncateLog.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceTruncateLog<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['truncateLog']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['truncateLog']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['truncateLog']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['truncateLog']['post']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceTruncateLogMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/users',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceUsersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['users']['get']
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
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['users']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectInstancesInstanceUsersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPutSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/users', 'PUT'] as const
}

export function getPutSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSqlV1beta4ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['users']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['put']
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
  const mutationDefaults = getPutSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationOptions<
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/users', 'POST'] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['users']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['post']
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
  const mutationDefaults = getPostSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationOptions<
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/users', 'DELETE'] as const
}

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['users']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['delete']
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
  const mutationDefaults = getDeleteSqlV1beta4ProjectsProjectInstancesInstanceUsersMutationOptions<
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

export function getSqlV1beta4ProjectsProjectInstancesInstanceUsersNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/users/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getSqlV1beta4ProjectsProjectInstancesInstanceUsersNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectInstancesInstanceUsersNameQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .users(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectInstancesInstanceUsersName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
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
                  ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectInstancesInstanceUsersNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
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
        getSqlV1beta4ProjectsProjectInstancesInstanceUsersNameQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsMutationKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/verifyExternalSyncSettings',
    'POST',
  ] as const
}

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['verifyExternalSyncSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .instances(toValue(params2))
        .verifyExternalSyncSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['verifyExternalSyncSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['verifyExternalSyncSettings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
    getPostSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsMutationOptions<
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

export function getSqlV1beta4ProjectsProjectOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sql', '/sql/v1beta4/projects/{project}/operations', toValue(params), keyArgs] as const
}

export function getSqlV1beta4ProjectsProjectOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getSqlV1beta4ProjectsProjectOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectOperationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
          .projects(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSqlV1beta4ProjectsProjectOperationsOperationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']>[0]
  >,
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/operations/{operation}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getSqlV1beta4ProjectsProjectOperationsOperationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getSqlV1beta4ProjectsProjectOperationsOperationQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .operations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectOperationsOperation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectOperationsOperationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSqlV1beta4ProjectsProjectOperationsOperationQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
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

export function getSqlV1beta4ProjectsProjectTiersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
) {
  return ['sql', '/sql/v1beta4/projects/{project}/tiers', toValue(params)] as const
}

export function getSqlV1beta4ProjectsProjectTiersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>[0],
) {
  return {
    queryKey: computed(() => getSqlV1beta4ProjectsProjectTiersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sql.v1beta4
        .projects(toValue(params))
        .tiers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSqlV1beta4ProjectsProjectTiers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sql.v1beta4.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSqlV1beta4ProjectsProjectTiersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSqlV1beta4ProjectsProjectTiersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sql.v1beta4
          .projects(toValue(params))
          .tiers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
