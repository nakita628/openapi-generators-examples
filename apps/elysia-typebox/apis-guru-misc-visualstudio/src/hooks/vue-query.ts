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

export function getApiKey() {
  return ['api'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getInternalKey() {
  return ['internal'] as const
}

export function getTunnelauthKey() {
  return ['tunnelauth'] as const
}

export function getWarmupKey() {
  return ['warmup'] as const
}

export function getPostApiV1AgentTelemetryMutationKey() {
  return ['api', '/api/v1/AgentTelemetry', 'POST'] as const
}

export function getPostApiV1AgentTelemetryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.AgentTelemetry.post>[0]
      options?: Parameters<typeof client.api.v1.AgentTelemetry.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AgentTelemetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.AgentTelemetry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AgentTelemetry<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.AgentTelemetry.post>[0]
            options?: Parameters<typeof client.api.v1.AgentTelemetry.post>[1]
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
  const mutationDefaults = getPostApiV1AgentTelemetryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1AgentTelemetryStandaloneMutationKey() {
  return ['api', '/api/v1/AgentTelemetry/standalone', 'POST'] as const
}

export function getPostApiV1AgentTelemetryStandaloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.standalone.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.standalone.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[0]
      options?: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AgentTelemetryStandaloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.AgentTelemetry.standalone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1AgentTelemetryStandalone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.standalone.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.AgentTelemetry.standalone.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[0]
            options?: Parameters<typeof client.api.v1.AgentTelemetry.standalone.post>[1]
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
  const mutationDefaults = getPostApiV1AgentTelemetryStandaloneMutationOptions<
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

export function getApiV1AgentsFamilyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Agents>[0]>,
) {
  return ['api', '/api/v1/Agents/{family}', toValue(params)] as const
}

export function getApiV1AgentsFamilyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Agents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Agents>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AgentsFamilyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Agents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AgentsFamily<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Agents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Agents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AgentsFamilyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Agents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AgentsFamilyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Agents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1EnvironmentsQueryKey(
  options?: Parameters<typeof client.api.v1.Environments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Environments', keyArgs] as const
}

export function getApiV1EnvironmentsQueryOptions(
  options?: Parameters<typeof client.api.v1.Environments.get>[0],
) {
  return {
    queryKey: getApiV1EnvironmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Environments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.Environments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Environments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Environments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Environments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EnvironmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EnvironmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Environments.get({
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

export function getPostApiV1EnvironmentsMutationKey() {
  return ['api', '/api/v1/Environments', 'POST'] as const
}

export function getPostApiV1EnvironmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.Environments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.Environments.post>[0]
      options?: Parameters<typeof client.api.v1.Environments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Environments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Environments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.Environments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.Environments.post>[0]
            options?: Parameters<typeof client.api.v1.Environments.post>[1]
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
  const mutationDefaults = getPostApiV1EnvironmentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1EnvironmentsEnvironmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Environments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Environments/{environmentId}', toValue(params), keyArgs] as const
}

export function getApiV1EnvironmentsEnvironmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Environments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EnvironmentsEnvironmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Environments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1EnvironmentsEnvironmentIdMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}', 'DELETE'] as const
}

export function getDeleteApiV1EnvironmentsEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1EnvironmentsEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1EnvironmentsEnvironmentIdMutationOptions<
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

export function getPatchApiV1EnvironmentsEnvironmentIdMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}', 'PATCH'] as const
}

export function getPatchApiV1EnvironmentsEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1EnvironmentsEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Environments(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1EnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['patch']>[1]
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
  const mutationDefaults = getPatchApiV1EnvironmentsEnvironmentIdMutationOptions<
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

export function getPostApiV1EnvironmentsEnvironmentIdCallbackMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/_callback', 'POST'] as const
}

export function getPostApiV1EnvironmentsEnvironmentIdCallbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EnvironmentsEnvironmentIdCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        ._callback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EnvironmentsEnvironmentIdCallback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['_callback']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['_callback']['post']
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
  const mutationDefaults = getPostApiV1EnvironmentsEnvironmentIdCallbackMutationOptions<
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

export function getApiV1EnvironmentsEnvironmentIdArchiveQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
) {
  return ['api', '/api/v1/Environments/{environmentId}/archive', toValue(params)] as const
}

export function getApiV1EnvironmentsEnvironmentIdArchiveQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdArchiveQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .archive.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EnvironmentsEnvironmentIdArchive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EnvironmentsEnvironmentIdArchiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdArchiveQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Environments(toValue(params))
          .archive.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1EnvironmentsEnvironmentIdArchiveMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/archive', 'POST'] as const
}

export function getPostApiV1EnvironmentsEnvironmentIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EnvironmentsEnvironmentIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EnvironmentsEnvironmentIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['archive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['archive']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['archive']['post']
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
  const mutationDefaults = getPostApiV1EnvironmentsEnvironmentIdArchiveMutationOptions<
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

export function getPostApiV1EnvironmentsEnvironmentIdExportMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/export', 'POST'] as const
}

export function getPostApiV1EnvironmentsEnvironmentIdExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EnvironmentsEnvironmentIdExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EnvironmentsEnvironmentIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['export']['post']>[1]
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
  const mutationDefaults = getPostApiV1EnvironmentsEnvironmentIdExportMutationOptions<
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

export function getPatchApiV1EnvironmentsEnvironmentIdFolderMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/folder', 'PATCH'] as const
}

export function getPatchApiV1EnvironmentsEnvironmentIdFolderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1EnvironmentsEnvironmentIdFolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .folder.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1EnvironmentsEnvironmentIdFolder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['folder']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['folder']['patch']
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
  const mutationDefaults = getPatchApiV1EnvironmentsEnvironmentIdFolderMutationOptions<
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

export function getApiV1EnvironmentsEnvironmentIdHeartbeattokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
) {
  return ['api', '/api/v1/Environments/{environmentId}/heartbeattoken', toValue(params)] as const
}

export function getApiV1EnvironmentsEnvironmentIdHeartbeattokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdHeartbeattokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .heartbeattoken.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EnvironmentsEnvironmentIdHeartbeattoken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EnvironmentsEnvironmentIdHeartbeattokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['heartbeattoken']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdHeartbeattokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Environments(toValue(params))
          .heartbeattoken.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1EnvironmentsEnvironmentIdNotifyMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/notify', 'POST'] as const
}

export function getPostApiV1EnvironmentsEnvironmentIdNotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EnvironmentsEnvironmentIdNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .notify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EnvironmentsEnvironmentIdNotify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['notify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['notify']['post']>[1]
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
  const mutationDefaults = getPostApiV1EnvironmentsEnvironmentIdNotifyMutationOptions<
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

export function getPutApiV1EnvironmentsEnvironmentIdPortsPortMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/ports/{port}', 'PUT'] as const
}

export function getPutApiV1EnvironmentsEnvironmentIdPortsPortMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Environments>['ports']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EnvironmentsEnvironmentIdPortsPortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .ports(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EnvironmentsEnvironmentIdPortsPort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Environments>['ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['put']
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
  const mutationDefaults = getPutApiV1EnvironmentsEnvironmentIdPortsPortMutationOptions<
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

export function getDeleteApiV1EnvironmentsEnvironmentIdPortsPortMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/ports/{port}', 'DELETE'] as const
}

export function getDeleteApiV1EnvironmentsEnvironmentIdPortsPortMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Environments>['ports']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1EnvironmentsEnvironmentIdPortsPortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .ports(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1EnvironmentsEnvironmentIdPortsPort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Environments>['ports']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.Environments>['ports']>['delete']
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
  const mutationDefaults = getDeleteApiV1EnvironmentsEnvironmentIdPortsPortMutationOptions<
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

export function getPatchApiV1EnvironmentsEnvironmentIdRestoreMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/restore', 'PATCH'] as const
}

export function getPatchApiV1EnvironmentsEnvironmentIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1EnvironmentsEnvironmentIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .restore.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1EnvironmentsEnvironmentIdRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['restore']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['restore']['patch']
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
  const mutationDefaults = getPatchApiV1EnvironmentsEnvironmentIdRestoreMutationOptions<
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

export function getPutApiV1EnvironmentsEnvironmentIdSecretsMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/secrets', 'PUT'] as const
}

export function getPutApiV1EnvironmentsEnvironmentIdSecretsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EnvironmentsEnvironmentIdSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .secrets.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EnvironmentsEnvironmentIdSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['secrets']['put']>[1]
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
  const mutationDefaults = getPutApiV1EnvironmentsEnvironmentIdSecretsMutationOptions<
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

export function getPostApiV1EnvironmentsEnvironmentIdShutdownMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/shutdown', 'POST'] as const
}

export function getPostApiV1EnvironmentsEnvironmentIdShutdownMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EnvironmentsEnvironmentIdShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .shutdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EnvironmentsEnvironmentIdShutdown<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['shutdown']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Environments>['shutdown']['post']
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
  const mutationDefaults = getPostApiV1EnvironmentsEnvironmentIdShutdownMutationOptions<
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

export function getPostApiV1EnvironmentsEnvironmentIdStartMutationKey() {
  return ['api', '/api/v1/Environments/{environmentId}/start', 'POST'] as const
}

export function getPostApiV1EnvironmentsEnvironmentIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EnvironmentsEnvironmentIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EnvironmentsEnvironmentIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['start']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Environments>['start']['post']>[1]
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
  const mutationDefaults = getPostApiV1EnvironmentsEnvironmentIdStartMutationOptions<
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

export function getApiV1EnvironmentsEnvironmentIdStateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
) {
  return ['api', '/api/v1/Environments/{environmentId}/state', toValue(params)] as const
}

export function getApiV1EnvironmentsEnvironmentIdStateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Environments>['state']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdStateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .state.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EnvironmentsEnvironmentIdState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['state']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EnvironmentsEnvironmentIdStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdStateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Environments(toValue(params))
          .state.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1EnvironmentsEnvironmentIdUpdatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
) {
  return ['api', '/api/v1/Environments/{environmentId}/updates', toValue(params)] as const
}

export function getApiV1EnvironmentsEnvironmentIdUpdatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Environments>['updates']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdUpdatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Environments(toValue(params))
        .updates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EnvironmentsEnvironmentIdUpdates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Environments>['updates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EnvironmentsEnvironmentIdUpdatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Environments>['updates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1EnvironmentsEnvironmentIdUpdatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Environments(toValue(params))
          .updates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1GenevaActionsBillingResendMutationKey() {
  return ['api', '/api/v1/GenevaActions/Billing/resend', 'POST'] as const
}

export function getPostApiV1GenevaActionsBillingResendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.Billing.resend.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.GenevaActions.Billing.resend.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[0]
      options?: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsBillingResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Billing.resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsBillingResend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.Billing.resend.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.GenevaActions.Billing.resend.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[0]
            options?: Parameters<typeof client.api.v1.GenevaActions.Billing.resend.post>[1]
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
  const mutationDefaults = getPostApiV1GenevaActionsBillingResendMutationOptions<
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

export function getApiV1GenevaActionsBillingEnvironmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Billing>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/GenevaActions/Billing/{environmentId}', toValue(params), keyArgs] as const
}

export function getApiV1GenevaActionsBillingEnvironmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Billing>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1GenevaActionsBillingEnvironmentIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.GenevaActions.Billing(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GenevaActionsBillingEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Billing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GenevaActionsBillingEnvironmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Billing>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1GenevaActionsBillingEnvironmentIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.GenevaActions.Billing(toValue(params)).get({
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

export function getApiV1GenevaActionsBillingEnvironmentIdStateChangesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Billing>[0]>,
) {
  return [
    'api',
    '/api/v1/GenevaActions/Billing/{environmentId}/state-changes',
    toValue(params),
  ] as const
}

export function getApiV1GenevaActionsBillingEnvironmentIdStateChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Billing>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1GenevaActionsBillingEnvironmentIdStateChangesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.GenevaActions.Billing(toValue(params))[
        'state-changes'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GenevaActionsBillingEnvironmentIdStateChanges<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Billing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GenevaActionsBillingEnvironmentIdStateChangesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1GenevaActionsBillingEnvironmentIdStateChangesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.GenevaActions.Billing(toValue(params))[
          'state-changes'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1GenevaActionsBillingEnvironmentIdStateChangesMutationKey() {
  return ['api', '/api/v1/GenevaActions/Billing/{environmentId}/state-changes', 'POST'] as const
}

export function getPostApiV1GenevaActionsBillingEnvironmentIdStateChangesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Billing>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsBillingEnvironmentIdStateChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Billing(toValue(params))[
        'state-changes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsBillingEnvironmentIdStateChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Billing>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Billing>['state-changes']['post']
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
  const mutationDefaults = getPostApiV1GenevaActionsBillingEnvironmentIdStateChangesMutationOptions<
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

export function getPostApiV1GenevaActionsConfigurationTargetMutationKey() {
  return ['api', '/api/v1/GenevaActions/Configuration/{target}', 'POST'] as const
}

export function getPostApiV1GenevaActionsConfigurationTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Configuration>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsConfigurationTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Configuration(toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsConfigurationTarget<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Configuration>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Configuration>['post']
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
  const mutationDefaults = getPostApiV1GenevaActionsConfigurationTargetMutationOptions<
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

export function getApiV1GenevaActionsConfigurationTargetKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Configuration>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>[0]
  >,
) {
  return [
    'api',
    '/api/v1/GenevaActions/Configuration/{target}/{key}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1GenevaActionsConfigurationTargetKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Configuration>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1GenevaActionsConfigurationTargetKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.GenevaActions.Configuration(toValue(params))(
        toValue(params2),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GenevaActionsConfigurationTargetKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Configuration>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GenevaActionsConfigurationTargetKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1GenevaActionsConfigurationTargetKeyQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.GenevaActions.Configuration(toValue(params))(
          toValue(params2),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1GenevaActionsConfigurationTargetKeyMutationKey() {
  return ['api', '/api/v1/GenevaActions/Configuration/{target}/{key}', 'DELETE'] as const
}

export function getDeleteApiV1GenevaActionsConfigurationTargetKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Configuration>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1GenevaActionsConfigurationTargetKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Configuration(toValue(params))(
        toValue(params2),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1GenevaActionsConfigurationTargetKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Configuration>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Configuration>>['delete']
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
  const mutationDefaults = getDeleteApiV1GenevaActionsConfigurationTargetKeyMutationOptions<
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

export function getApiV1GenevaActionsEnvironmentsEnvironmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
) {
  return ['api', '/api/v1/GenevaActions/Environments/{environmentId}', toValue(params)] as const
}

export function getApiV1GenevaActionsEnvironmentsEnvironmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1GenevaActionsEnvironmentsEnvironmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.GenevaActions.Environments(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GenevaActionsEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GenevaActionsEnvironmentsEnvironmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1GenevaActionsEnvironmentsEnvironmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.GenevaActions.Environments(toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1GenevaActionsEnvironmentsEnvironmentIdMutationKey() {
  return ['api', '/api/v1/GenevaActions/Environments/{environmentId}', 'DELETE'] as const
}

export function getDeleteApiV1GenevaActionsEnvironmentsEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1GenevaActionsEnvironmentsEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Environments(
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1GenevaActionsEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['delete']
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
  const mutationDefaults = getDeleteApiV1GenevaActionsEnvironmentsEnvironmentIdMutationOptions<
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

export function getPutApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveMutationKey() {
  return ['api', '/api/v1/GenevaActions/Environments/{environmentId}/archive', 'PUT'] as const
}

export function getPutApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Environments(
        toValue(params),
      ).archive.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1GenevaActionsEnvironmentsEnvironmentIdArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['archive']['put']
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
  const mutationDefaults = getPutApiV1GenevaActionsEnvironmentsEnvironmentIdArchiveMutationOptions<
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

export function getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
    >[0]
  >,
) {
  return [
    'api',
    '/api/v1/GenevaActions/Environments/{environmentId}/archived_storage_sas/{targetBlob}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.GenevaActions.Environments(toValue(params))
        .archived_storage_sas(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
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
                    typeof client.api.v1.GenevaActions.Environments
                  >['archived_storage_sas']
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
                    typeof client.api.v1.GenevaActions.Environments
                  >['archived_storage_sas']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.GenevaActions.Environments>['archived_storage_sas']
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
        getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlobQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.GenevaActions.Environments(toValue(params))
          .archived_storage_sas(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownMutationKey() {
  return ['api', '/api/v1/GenevaActions/Environments/{environmentId}/shutdown', 'PUT'] as const
}

export function getPutApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Environments(
        toValue(params),
      ).shutdown.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Environments>['shutdown']['put']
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
  const mutationDefaults = getPutApiV1GenevaActionsEnvironmentsEnvironmentIdShutdownMutationOptions<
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

export function getPostApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsMutationKey() {
  return [
    'api',
    '/api/v1/GenevaActions/Environments/{environmentId}/upload/running/vm/logs',
    'POST',
  ] as const
}

export function getPostApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.GenevaActions.Environments
        >['upload']['running']['vm']['logs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.v1.GenevaActions.Environments
          >['upload']['running']['vm']['logs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.api.v1.GenevaActions.Environments
        >['upload']['running']['vm']['logs']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.api.v1.GenevaActions.Environments
        >['upload']['running']['vm']['logs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Environments(
        toValue(params),
      ).upload.running.vm.logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.GenevaActions.Environments
        >['upload']['running']['vm']['logs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Environments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.GenevaActions.Environments
                >['upload']['running']['vm']['logs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                typeof client.api.v1.GenevaActions.Environments
              >['upload']['running']['vm']['logs']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.GenevaActions.Environments
              >['upload']['running']['vm']['logs']['post']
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
    getPostApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogsMutationOptions<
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

export function getPostApiV1GenevaActionsPoolsChangeResourceDeletionSettingMutationKey() {
  return ['api', '/api/v1/GenevaActions/Pools/change-resource-deletion-setting', 'POST'] as const
}

export function getPostApiV1GenevaActionsPoolsChangeResourceDeletionSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsPoolsChangeResourceDeletionSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Pools[
        'change-resource-deletion-setting'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsPoolsChangeResourceDeletionSetting<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1.GenevaActions.Pools)['change-resource-deletion-setting']['post']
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
    getPostApiV1GenevaActionsPoolsChangeResourceDeletionSettingMutationOptions<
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

export function getPostApiV1GenevaActionsPoolsPoolCodeRotatePoolMutationKey() {
  return ['api', '/api/v1/GenevaActions/Pools/{poolCode}/rotate-pool', 'POST'] as const
}

export function getPostApiV1GenevaActionsPoolsPoolCodeRotatePoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Pools>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsPoolsPoolCodeRotatePoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Pools(toValue(params))[
        'rotate-pool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsPoolsPoolCodeRotatePool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Pools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.GenevaActions.Pools>['rotate-pool']['post']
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
  const mutationDefaults = getPostApiV1GenevaActionsPoolsPoolCodeRotatePoolMutationOptions<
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

export function getPostApiV1GenevaActionsPoolsTargetMutationKey() {
  return ['api', '/api/v1/GenevaActions/Pools/{target}', 'POST'] as const
}

export function getPostApiV1GenevaActionsPoolsTargetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Pools>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsPoolsTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Pools(toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsPoolsTarget<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Pools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.GenevaActions.Pools>['post']>[1]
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
  const mutationDefaults = getPostApiV1GenevaActionsPoolsTargetMutationOptions<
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

export function getPostApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettingsMutationKey() {
  return ['api', '/api/v1/GenevaActions/Prebuilds/pools/createorupdatesettings', 'POST'] as const
}

export function getPostApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
      >[0]
      options?: Parameters<
        typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettings<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
            >[0]
            options?: Parameters<
              typeof client.api.v1.GenevaActions.Prebuilds.pools.createorupdatesettings.post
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
    getPostApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettingsMutationOptions<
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

export function getPostApiV1GenevaActionsPrebuildsPoolsDeleteMutationKey() {
  return ['api', '/api/v1/GenevaActions/Prebuilds/pools/delete', 'POST'] as const
}

export function getPostApiV1GenevaActionsPrebuildsPoolsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[0]
      options?: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsPrebuildsPoolsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Prebuilds.pools.delete.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsPrebuildsPoolsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[0]
            options?: Parameters<typeof client.api.v1.GenevaActions.Prebuilds.pools.delete.post>[1]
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
  const mutationDefaults = getPostApiV1GenevaActionsPrebuildsPoolsDeleteMutationOptions<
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

export function getPostApiV1GenevaActionsPrivacyRefreshProfileTelemetryPropertiesMutationKey() {
  return [
    'api',
    '/api/v1/GenevaActions/Privacy/refresh-profile-telemetry-properties',
    'POST',
  ] as const
}

export function getPostApiV1GenevaActionsPrivacyRefreshProfileTelemetryPropertiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsPrivacyRefreshProfileTelemetryPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Privacy[
        'refresh-profile-telemetry-properties'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsPrivacyRefreshProfileTelemetryProperties<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1.GenevaActions.Privacy)['refresh-profile-telemetry-properties']['post']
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
    getPostApiV1GenevaActionsPrivacyRefreshProfileTelemetryPropertiesMutationOptions<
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

export function getPostApiV1GenevaActionsResourcesResourceIdUnderInvestigationMutationKey() {
  return [
    'api',
    '/api/v1/GenevaActions/Resources/{resourceId}/under-investigation',
    'POST',
  ] as const
}

export function getPostApiV1GenevaActionsResourcesResourceIdUnderInvestigationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsResourcesResourceIdUnderInvestigationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.Resources(toValue(params))[
        'under-investigation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsResourcesResourceIdUnderInvestigation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.GenevaActions.Resources>['under-investigation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.GenevaActions.Resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.GenevaActions.Resources
                >['under-investigation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                typeof client.api.v1.GenevaActions.Resources
              >['under-investigation']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.GenevaActions.Resources
              >['under-investigation']['post']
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
    getPostApiV1GenevaActionsResourcesResourceIdUnderInvestigationMutationOptions<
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

export function getPostApiV1GenevaActionsVnetPoolDefinitionsMutationKey() {
  return ['api', '/api/v1/GenevaActions/VnetPoolDefinitions', 'POST'] as const
}

export function getPostApiV1GenevaActionsVnetPoolDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[0]
      options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GenevaActionsVnetPoolDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.VnetPoolDefinitions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GenevaActionsVnetPoolDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[0]
            options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.post>[1]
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
  const mutationDefaults = getPostApiV1GenevaActionsVnetPoolDefinitionsMutationOptions<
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

export function getDeleteApiV1GenevaActionsVnetPoolDefinitionsMutationKey() {
  return ['api', '/api/v1/GenevaActions/VnetPoolDefinitions', 'DELETE'] as const
}

export function getDeleteApiV1GenevaActionsVnetPoolDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[0]
      options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1GenevaActionsVnetPoolDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.GenevaActions.VnetPoolDefinitions.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1GenevaActionsVnetPoolDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[0]
            options?: Parameters<typeof client.api.v1.GenevaActions.VnetPoolDefinitions.delete>[1]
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
  const mutationDefaults = getDeleteApiV1GenevaActionsVnetPoolDefinitionsMutationOptions<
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

export function getPostApiV1HeartBeatMutationKey() {
  return ['api', '/api/v1/HeartBeat', 'POST'] as const
}

export function getPostApiV1HeartBeatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.HeartBeat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.HeartBeat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.HeartBeat.post>[0]
      options?: Parameters<typeof client.api.v1.HeartBeat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1HeartBeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.HeartBeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1HeartBeat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.HeartBeat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.HeartBeat.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.HeartBeat.post>[0]
            options?: Parameters<typeof client.api.v1.HeartBeat.post>[1]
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
  const mutationDefaults = getPostApiV1HeartBeatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LocationsQueryKey() {
  return ['api', '/api/v1/Locations'] as const
}

export function getApiV1LocationsQueryOptions(
  options?: Parameters<typeof client.api.v1.Locations.get>[0],
) {
  return {
    queryKey: getApiV1LocationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Locations<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.Locations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.Locations.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1LocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LocationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Locations.get({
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

export function getApiV1LocationsLocationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Locations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Locations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Locations/{location}', toValue(params), keyArgs] as const
}

export function getApiV1LocationsLocationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Locations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Locations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1LocationsLocationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Locations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LocationsLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Locations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LocationsLocationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1LocationsLocationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Locations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1PrebuildsPoolsPoolIdInstancesMutationKey() {
  return ['api', '/api/v1/Prebuilds/pools/{poolId}/instances', 'PUT'] as const
}

export function getPutApiV1PrebuildsPoolsPoolIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.pools>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PrebuildsPoolsPoolIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Prebuilds.pools(toValue(params)).instances.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PrebuildsPoolsPoolIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.pools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['put']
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
  const mutationDefaults = getPutApiV1PrebuildsPoolsPoolIdInstancesMutationOptions<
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

export function getPostApiV1PrebuildsPoolsPoolIdInstancesMutationKey() {
  return ['api', '/api/v1/Prebuilds/pools/{poolId}/instances', 'POST'] as const
}

export function getPostApiV1PrebuildsPoolsPoolIdInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.pools>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PrebuildsPoolsPoolIdInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Prebuilds.pools(toValue(params)).instances.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PrebuildsPoolsPoolIdInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.pools>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Prebuilds.pools>['instances']['post']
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
  const mutationDefaults = getPostApiV1PrebuildsPoolsPoolIdInstancesMutationOptions<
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

export function getApiV1PrebuildsTemplateEnvironmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.template>[0]>,
) {
  return ['api', '/api/v1/Prebuilds/template/{environmentId}', toValue(params)] as const
}

export function getApiV1PrebuildsTemplateEnvironmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.template>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PrebuildsTemplateEnvironmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Prebuilds.template(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PrebuildsTemplateEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.template>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PrebuildsTemplateEnvironmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Prebuilds.template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PrebuildsTemplateEnvironmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Prebuilds.template(toValue(params)).get({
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

export function getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.templates.repo>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
      >['location']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
      >['location']
    >['skus']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/Prebuilds/templates/repo/{repoId}/branch/{branchName}/hash/{prebuildHash}/location/{location}/skus',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.templates.repo>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
      >['location']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
      >['location']
    >['skus']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Prebuilds.templates
        .repo(toValue(params))
        .branch(toValue(params2))
        .hash(toValue(params3))
        .location(toValue(params4))
        .skus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
          >['location']
        >['skus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
          >['location']
        >['skus']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Prebuilds.templates.repo>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
      >['location']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']
                    >['hash']
                  >['location']
                >['skus']['get']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']
                    >['hash']
                  >['location']
                >['skus']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Prebuilds.templates.repo>['branch']>['hash']
        >['location']
      >['skus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkusQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Prebuilds.templates
          .repo(toValue(params))
          .branch(toValue(params2))
          .hash(toValue(params3))
          .location(toValue(params4))
          .skus.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1SasQueryKey() {
  return ['api', '/api/v1/Sas'] as const
}

export function getApiV1SasQueryOptions(options?: Parameters<typeof client.api.v1.Sas.get>[0]) {
  return {
    queryKey: getApiV1SasQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Sas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Sas<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Sas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Sas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.Sas.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.Sas.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1SasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Sas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SasQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Sas.get({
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

export function getApiV1SecretsQueryKey(options?: Parameters<typeof client.api.v1.Secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Secrets', keyArgs] as const
}

export function getApiV1SecretsQueryOptions(
  options?: Parameters<typeof client.api.v1.Secrets.get>[0],
) {
  return {
    queryKey: getApiV1SecretsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Secrets<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1SecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SecretsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Secrets.get({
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

export function getPostApiV1SecretsMutationKey() {
  return ['api', '/api/v1/Secrets', 'POST'] as const
}

export function getPostApiV1SecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.Secrets.post>[0]
      options?: Parameters<typeof client.api.v1.Secrets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Secrets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.Secrets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.Secrets.post>[0]
            options?: Parameters<typeof client.api.v1.Secrets.post>[1]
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
  const mutationDefaults = getPostApiV1SecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1SecretsSecretIdMutationKey() {
  return ['api', '/api/v1/Secrets/{secretId}', 'PUT'] as const
}

export function getPutApiV1SecretsSecretIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Secrets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SecretsSecretIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Secrets(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SecretsSecretId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['put']>[1]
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
  const mutationDefaults = getPutApiV1SecretsSecretIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1SecretsSecretIdMutationKey() {
  return ['api', '/api/v1/Secrets/{secretId}', 'DELETE'] as const
}

export function getDeleteApiV1SecretsSecretIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Secrets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SecretsSecretIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Secrets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SecretsSecretId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Secrets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Secrets>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1SecretsSecretIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1TenantTenantIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tenant>[0]>,
) {
  return ['api', '/api/v1/Tenant/{tenantId}', toValue(params)] as const
}

export function getApiV1TenantTenantIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tenant>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TenantTenantIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Tenant(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TenantTenantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tenant>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TenantTenantIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TenantTenantIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Tenant(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TenantTenantIdMutationKey() {
  return ['api', '/api/v1/Tenant/{tenantId}', 'PUT'] as const
}

export function getPutApiV1TenantTenantIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tenant>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TenantTenantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tenant(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tenant>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['put']>[1]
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
  const mutationDefaults = getPutApiV1TenantTenantIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1TenantTenantIdMutationKey() {
  return ['api', '/api/v1/Tenant/{tenantId}', 'DELETE'] as const
}

export function getDeleteApiV1TenantTenantIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tenant>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TenantTenantIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tenant(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TenantTenantId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tenant>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Tenant>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.Tenant>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1TenantTenantIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1TokensPlansPlanNameDeleteAllCodespacesMutationKey() {
  return ['api', '/api/v1/Tokens/plans/{planName}/deleteAllCodespaces', 'POST'] as const
}

export function getPostApiV1TokensPlansPlanNameDeleteAllCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TokensPlansPlanNameDeleteAllCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.plans(
        toValue(params),
      ).deleteAllCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensPlansPlanNameDeleteAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['deleteAllCodespaces']['post']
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
  const mutationDefaults = getPostApiV1TokensPlansPlanNameDeleteAllCodespacesMutationOptions<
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

export function getPostApiV1TokensPlansPlanNameReadAllCodespacesMutationKey() {
  return ['api', '/api/v1/Tokens/plans/{planName}/readAllCodespaces', 'POST'] as const
}

export function getPostApiV1TokensPlansPlanNameReadAllCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TokensPlansPlanNameReadAllCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.plans(
        toValue(params),
      ).readAllCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensPlansPlanNameReadAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['readAllCodespaces']['post']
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
  const mutationDefaults = getPostApiV1TokensPlansPlanNameReadAllCodespacesMutationOptions<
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

export function getPostApiV1TokensPlansPlanNameWriteCodespacesMutationKey() {
  return ['api', '/api/v1/Tokens/plans/{planName}/writeCodespaces', 'POST'] as const
}

export function getPostApiV1TokensPlansPlanNameWriteCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TokensPlansPlanNameWriteCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.plans(
        toValue(params),
      ).writeCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensPlansPlanNameWriteCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['writeCodespaces']['post']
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
  const mutationDefaults = getPostApiV1TokensPlansPlanNameWriteCodespacesMutationOptions<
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

export function getPostApiV1TokensPlansPlanNameWriteDelegatesMutationKey() {
  return ['api', '/api/v1/Tokens/plans/{planName}/writeDelegates', 'POST'] as const
}

export function getPostApiV1TokensPlansPlanNameWriteDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TokensPlansPlanNameWriteDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.plans(toValue(params)).writeDelegates.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensPlansPlanNameWriteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.Tokens.plans>['writeDelegates']['post']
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
  const mutationDefaults = getPostApiV1TokensPlansPlanNameWriteDelegatesMutationOptions<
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

export function getPutApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameMutationKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}',
    'PUT',
  ] as const
}

export function getPutApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers(toValue(params3))
        .plans(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                    >['providers']
                  >['plans']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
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
    getPutApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesMutationKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/deleteAllCodespaces',
    'POST',
  ] as const
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllCodespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers(toValue(params3))
        .plans(toValue(params4))
        .deleteAllCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                    >['providers']
                  >['plans']
                >['deleteAllCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['deleteAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['deleteAllCodespaces']['post']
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
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespacesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsMutationKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/deleteAllEnvironments',
    'POST',
  ] as const
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['deleteAllEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllEnvironments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers(toValue(params3))
        .plans(toValue(params4))
        .deleteAllEnvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['deleteAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                    >['providers']
                  >['plans']
                >['deleteAllEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['deleteAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['deleteAllEnvironments']['post']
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
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironmentsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesMutationKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/readAllCodespaces',
    'POST',
  ] as const
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllCodespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers(toValue(params3))
        .plans(toValue(params4))
        .readAllCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                    >['providers']
                  >['plans']
                >['readAllCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['readAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['readAllCodespaces']['post']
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
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespacesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsMutationKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/readAllEnvironments',
    'POST',
  ] as const
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['readAllEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllEnvironments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers(toValue(params3))
        .plans(toValue(params4))
        .readAllEnvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['readAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                    >['providers']
                  >['plans']
                >['readAllEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['readAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['readAllEnvironments']['post']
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
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironmentsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesMutationKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/writeCodespaces',
    'POST',
  ] as const
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeCodespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers(toValue(params3))
        .plans(toValue(params4))
        .writeCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                    >['providers']
                  >['plans']
                >['writeCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeCodespaces']['post']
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
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespacesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesMutationKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/writeDelegates',
    'POST',
  ] as const
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeDelegates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeDelegates']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeDelegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers(toValue(params3))
        .plans(toValue(params4))
        .writeDelegates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                    >['providers']
                  >['plans']
                >['writeDelegates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeDelegates']['post']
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
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegatesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsMutationKey() {
  return [
    'api',
    '/api/v1/Tokens/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/{providerNamespace}/plans/{resourceName}/writeEnvironments',
    'POST',
  ] as const
}

export function getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
              >['providers']
            >['plans']
          >['writeEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeEnvironments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.Tokens.subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers(toValue(params3))
        .plans(toValue(params4))
        .writeEnvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
            >['providers']
          >['plans']
        >['writeEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tokens.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
      >['providers']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
        >['providers']
      >['plans']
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                    >['providers']
                  >['plans']
                >['writeEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.Tokens.subscriptions>['resourceGroups']
                  >['providers']
                >['plans']
              >['writeEnvironments']['post']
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
    getPostApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironmentsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TunnelEnvironmentIdPortInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tunnel>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Tunnel/{environmentId}/portInfo', toValue(params), keyArgs] as const
}

export function getApiV1TunnelEnvironmentIdPortInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tunnel>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TunnelEnvironmentIdPortInfoQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Tunnel(toValue(params))
        .portInfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TunnelEnvironmentIdPortInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Tunnel>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TunnelEnvironmentIdPortInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Tunnel>['portInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TunnelEnvironmentIdPortInfoQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Tunnel(toValue(params))
          .portInfo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UserSubscriptionsMutationKey() {
  return ['api', '/api/v1/UserSubscriptions', 'POST'] as const
}

export function getPostApiV1UserSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.UserSubscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.UserSubscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UserSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.UserSubscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UserSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.UserSubscriptions.post>[0]
            options?: Parameters<typeof client.api.v1.UserSubscriptions.post>[1]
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
  const mutationDefaults = getPostApiV1UserSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1UserSubscriptionsMutationKey() {
  return ['api', '/api/v1/UserSubscriptions', 'DELETE'] as const
}

export function getDeleteApiV1UserSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[0]
      options?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UserSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.UserSubscriptions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UserSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.UserSubscriptions.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[0]
            options?: Parameters<typeof client.api.v1.UserSubscriptions.delete>[1]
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
  const mutationDefaults = getDeleteApiV1UserSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PoolsDefaultQueryKey(
  options?: Parameters<typeof client.api.v1.pools.default.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/pools/default', keyArgs] as const
}

export function getApiV1PoolsDefaultQueryOptions(
  options?: Parameters<typeof client.api.v1.pools.default.get>[0],
) {
  return {
    queryKey: getApiV1PoolsDefaultQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.pools.default.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PoolsDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.pools.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.pools.default.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.pools.default.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.pools.default.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PoolsDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.pools.default.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PoolsDefaultQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.pools.default.get({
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

export function getPutApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/GitHub.Network/{resourceType}/SubscriptionLifeCycleNotification',
    'PUT',
  ] as const
}

export function getPutApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['SubscriptionLifeCycleNotification']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['SubscriptionLifeCycleNotification']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['SubscriptionLifeCycleNotification']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['SubscriptionLifeCycleNotification']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .providers['GitHub.Network'](toValue(params2))
        .SubscriptionLifeCycleNotification.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['SubscriptionLifeCycleNotification']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
                >['SubscriptionLifeCycleNotification']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
              >['SubscriptionLifeCycleNotification']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
              >['SubscriptionLifeCycleNotification']['put']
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
    getPutApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotificationMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/GitHub.Network/{resourceType}/resourceReadBegin',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .providers['GitHub.Network'](toValue(params2))
        .resourceReadBegin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
                >['resourceReadBegin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['providers']['GitHub.Network']
              >['resourceReadBegin']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBeginMutationOptions<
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

export function getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.Codespaces/plans/SubscriptionLifeCycleNotification',
    'PUT',
  ] as const
}

export function getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .providers['Microsoft.Codespaces'].plans.SubscriptionLifeCycleNotification.put(
          body,
          options,
        )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.subscriptions
                >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.Codespaces']['plans']['SubscriptionLifeCycleNotification']['put']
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
    getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotificationMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .providers['Microsoft.Codespaces'].plans.resourceReadBegin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.subscriptions
                >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBeginMutationOptions<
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

export function getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.VSOnline/plans/SubscriptionLifeCycleNotification',
    'PUT',
  ] as const
}

export function getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .providers['Microsoft.VSOnline'].plans.SubscriptionLifeCycleNotification.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.subscriptions
                >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.VSOnline']['plans']['SubscriptionLifeCycleNotification']['put']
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
    getPutApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotificationMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.v1.subscriptions
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .providers['Microsoft.VSOnline'].plans.resourceReadBegin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v1.subscriptions
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.subscriptions
                >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.subscriptions
              >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBeginMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/resourceReadBegin',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >['resourceReadBegin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))
        .resourceReadBegin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['GitHub.Network']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >['resourceReadBegin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['GitHub.Network']
              >['resourceReadBegin']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBeginMutationOptions<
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

export function getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}',
    'PUT',
  ] as const
}

export function getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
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
    getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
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
    getDeleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}',
    'PATCH',
  ] as const
}

export function getPatchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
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
    getPatchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceCreationCompleted',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationCompleted']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationCompleted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .resourceCreationCompleted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['resourceCreationCompleted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceCreationCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceCreationCompleted']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompletedMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceCreationValidate',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceCreationValidate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationValidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationValidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .resourceCreationValidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceCreationValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['resourceCreationValidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceCreationValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceCreationValidate']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceDeletionCompleted',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionCompleted']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionCompleted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .resourceDeletionCompleted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['resourceDeletionCompleted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceDeletionCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceDeletionCompleted']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompletedMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceDeletionValidate',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceDeletionValidate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionValidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionValidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .resourceDeletionValidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceDeletionValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['resourceDeletionValidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceDeletionValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceDeletionValidate']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourcePatchCompleted',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchCompleted']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchCompleted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .resourcePatchCompleted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['resourcePatchCompleted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourcePatchCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourcePatchCompleted']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompletedMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourcePatchValidate',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourcePatchValidate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchValidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchValidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .resourcePatchValidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourcePatchValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['resourcePatchValidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourcePatchValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourcePatchValidate']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/GitHub.Network/{resourceType}/{resourceName}/resourceReadBegin',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['GitHub.Network']
            >
          >['resourceReadBegin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceReadBegin']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceReadBegin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['GitHub.Network'](toValue(params3))(toValue(params4))
        .resourceReadBegin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['GitHub.Network']
          >
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['GitHub.Network']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['GitHub.Network']
      >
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
                    ReturnType<
                      ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                    >['providers']['GitHub.Network']
                  >
                >['resourceReadBegin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['GitHub.Network']
                >
              >['resourceReadBegin']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBeginMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/resourceReadBegin',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans.resourceReadBegin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.Codespaces']['plans']['resourceReadBegin']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBeginMutationOptions<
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

export function getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}',
    'PUT',
  ] as const
}

export function getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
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
    getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteAllCodespaces',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllCodespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .deleteAllCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['deleteAllCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteAllCodespaces']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespacesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteAllEnvironments',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteAllEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllEnvironments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .deleteAllEnvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['deleteAllEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteAllEnvironments']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironmentsMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readAllCodespaces',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllCodespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .readAllCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['readAllCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readAllCodespaces']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespacesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readAllEnvironments',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readAllEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllEnvironments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .readAllEnvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['readAllEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readAllEnvironments']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironmentsMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/readDelegates',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['readDelegates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readDelegates']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readDelegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .readDelegates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['readDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['readDelegates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['readDelegates']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegatesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceCreationCompleted',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationCompleted']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationCompleted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .resourceCreationCompleted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['resourceCreationCompleted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceCreationCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceCreationCompleted']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompletedMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceCreationValidate',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceCreationValidate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationValidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationValidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .resourceCreationValidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceCreationValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['resourceCreationValidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceCreationValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceCreationValidate']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidateMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceDeletionValidate',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceDeletionValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceDeletionValidate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceDeletionValidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceDeletionValidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .resourceDeletionValidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceDeletionValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['resourceDeletionValidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceDeletionValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceDeletionValidate']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidateMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourcePatchCompleted',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchCompleted']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchCompleted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .resourcePatchCompleted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['resourcePatchCompleted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourcePatchCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourcePatchCompleted']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompletedMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourcePatchValidate',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourcePatchValidate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchValidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchValidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .resourcePatchValidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourcePatchValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['resourcePatchValidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourcePatchValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourcePatchValidate']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidateMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/resourceReadBegin',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['resourceReadBegin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceReadBegin']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceReadBegin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .resourceReadBegin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['resourceReadBegin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['resourceReadBegin']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBeginMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/writeCodespaces',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeCodespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .writeCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['writeCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeCodespaces']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespacesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/writeDelegates',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeDelegates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeDelegates']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeDelegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .writeDelegates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['writeDelegates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeDelegates']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegatesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/writeEnvironments',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.Codespaces']['plans']
          >['writeEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeEnvironments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .writeEnvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.Codespaces']['plans']
        >['writeEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.Codespaces']['plans']
                >['writeEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.Codespaces']['plans']
              >['writeEnvironments']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironmentsMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/resourceReadBegin',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans.resourceReadBegin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
        >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
              >['providers']['Microsoft.VSOnline']['plans']['resourceReadBegin']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBeginMutationOptions<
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

export function getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}',
    'PUT',
  ] as const
}

export function getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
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
    getPutApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteAllCodespaces',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllCodespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .deleteAllCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['deleteAllCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteAllCodespaces']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespacesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteAllEnvironments',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteAllEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllEnvironments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .deleteAllEnvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['deleteAllEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteAllEnvironments']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironmentsMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readAllCodespaces',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllCodespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .readAllCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['readAllCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readAllCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readAllCodespaces']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespacesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readAllEnvironments',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readAllEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllEnvironments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .readAllEnvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readAllEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['readAllEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readAllEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readAllEnvironments']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironmentsMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/readDelegates',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['readDelegates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readDelegates']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readDelegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .readDelegates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['readDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['readDelegates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['readDelegates']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegatesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceCreationCompleted',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationCompleted']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationCompleted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .resourceCreationCompleted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['resourceCreationCompleted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceCreationCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceCreationCompleted']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompletedMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceCreationValidate',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceCreationValidate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationValidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationValidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .resourceCreationValidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceCreationValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['resourceCreationValidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceCreationValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceCreationValidate']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidateMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceDeletionValidate',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceDeletionValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceDeletionValidate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceDeletionValidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceDeletionValidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .resourceDeletionValidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceDeletionValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['resourceDeletionValidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceDeletionValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceDeletionValidate']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidateMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourcePatchCompleted',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchCompleted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchCompleted']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchCompleted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .resourcePatchCompleted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompleted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchCompleted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['resourcePatchCompleted']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourcePatchCompleted']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourcePatchCompleted']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompletedMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourcePatchValidate',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourcePatchValidate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchValidate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchValidate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .resourcePatchValidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourcePatchValidate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['resourcePatchValidate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourcePatchValidate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourcePatchValidate']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidateMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/resourceReadBegin',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['resourceReadBegin']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceReadBegin']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceReadBegin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .resourceReadBegin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBegin<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['resourceReadBegin']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['resourceReadBegin']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceReadBegin']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['resourceReadBegin']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBeginMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/writeCodespaces',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeCodespaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeCodespaces']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeCodespaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .writeCodespaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespaces<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeCodespaces']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['writeCodespaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeCodespaces']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeCodespaces']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespacesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/writeDelegates',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeDelegates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeDelegates']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeDelegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .writeDelegates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['writeDelegates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeDelegates']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegatesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/writeEnvironments',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
            >['providers']['Microsoft.VSOnline']['plans']
          >['writeEnvironments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeEnvironments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeEnvironments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .resourceGroups(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .writeEnvironments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
          >['providers']['Microsoft.VSOnline']['plans']
        >['writeEnvironments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                  >['providers']['Microsoft.VSOnline']['plans']
                >['writeEnvironments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeEnvironments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>['resourceGroups']
                >['providers']['Microsoft.VSOnline']['plans']
              >['writeEnvironments']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironmentsMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/{resourceGroup}/providers/Microsoft.Codespaces/plans/{resourceName}/deleteDelegates',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.subscriptions>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>
      >['providers']['Microsoft.Codespaces']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.Codespaces']['plans']
          >['deleteDelegates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteDelegates']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteDelegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))(toValue(params2))
        .providers['Microsoft.Codespaces'].plans(toValue(params3))
        .deleteDelegates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.Codespaces']['plans']
        >['deleteDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.subscriptions>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>
      >['providers']['Microsoft.Codespaces']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>
                  >['providers']['Microsoft.Codespaces']['plans']
                >['deleteDelegates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>
                >['providers']['Microsoft.Codespaces']['plans']
              >['deleteDelegates']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegatesMutationOptions<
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

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesMutationKey() {
  return [
    'api',
    '/api/v1/subscriptions/{subscriptionId}/{resourceGroup}/providers/Microsoft.VSOnline/plans/{resourceName}/deleteDelegates',
    'POST',
  ] as const
}

export function getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.subscriptions>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>
      >['providers']['Microsoft.VSOnline']['plans']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v1.subscriptions>
            >['providers']['Microsoft.VSOnline']['plans']
          >['deleteDelegates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteDelegates']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteDelegates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))(toValue(params2))
        .providers['Microsoft.VSOnline'].plans(toValue(params3))
        .deleteDelegates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegates<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.subscriptions>
          >['providers']['Microsoft.VSOnline']['plans']
        >['deleteDelegates']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.subscriptions>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.api.v1.subscriptions>
      >['providers']['Microsoft.VSOnline']['plans']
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
                    ReturnType<typeof client.api.v1.subscriptions>
                  >['providers']['Microsoft.VSOnline']['plans']
                >['deleteDelegates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteDelegates']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.subscriptions>
                >['providers']['Microsoft.VSOnline']['plans']
              >['deleteDelegates']['post']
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
    getPostApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegatesMutationOptions<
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

export function getApiV1TenantTenantIdPoolPoolNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0]>,
) {
  return [
    'api',
    '/api/v1/tenant/{tenantId}/Pool/{poolName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1TenantTenantIdPoolPoolNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TenantTenantIdPoolPoolNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .Pool(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TenantTenantIdPoolPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TenantTenantIdPoolPoolNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TenantTenantIdPoolPoolNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tenant(toValue(params))
          .Pool(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TenantTenantIdPoolPoolNameMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/Pool/{poolName}', 'PUT'] as const
}

export function getPutApiV1TenantTenantIdPoolPoolNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TenantTenantIdPoolPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .Pool(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TenantTenantIdPoolPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['put']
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
  const mutationDefaults = getPutApiV1TenantTenantIdPoolPoolNameMutationOptions<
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

export function getDeleteApiV1TenantTenantIdPoolPoolNameMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/Pool/{poolName}', 'DELETE'] as const
}

export function getDeleteApiV1TenantTenantIdPoolPoolNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TenantTenantIdPoolPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .Pool(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TenantTenantIdPoolPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['delete']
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
  const mutationDefaults = getDeleteApiV1TenantTenantIdPoolPoolNameMutationOptions<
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

export function getPatchApiV1TenantTenantIdPoolPoolNameMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/Pool/{poolName}', 'PATCH'] as const
}

export function getPatchApiV1TenantTenantIdPoolPoolNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1TenantTenantIdPoolPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .Pool(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1TenantTenantIdPoolPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['Pool']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['Pool']>['patch']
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
  const mutationDefaults = getPatchApiV1TenantTenantIdPoolPoolNameMutationOptions<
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

export function getApiV1TenantTenantIdPoolGroupPoolGroupNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0]>,
) {
  return [
    'api',
    '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1TenantTenantIdPoolGroupPoolGroupNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TenantTenantIdPoolGroupPoolGroupNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .PoolGroup(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TenantTenantIdPoolGroupPoolGroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TenantTenantIdPoolGroupPoolGroupNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1TenantTenantIdPoolGroupPoolGroupNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tenant(toValue(params))
          .PoolGroup(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TenantTenantIdPoolGroupPoolGroupNameMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}', 'PUT'] as const
}

export function getPutApiV1TenantTenantIdPoolGroupPoolGroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TenantTenantIdPoolGroupPoolGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .PoolGroup(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TenantTenantIdPoolGroupPoolGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['put']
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
  const mutationDefaults = getPutApiV1TenantTenantIdPoolGroupPoolGroupNameMutationOptions<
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

export function getDeleteApiV1TenantTenantIdPoolGroupPoolGroupNameMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}', 'DELETE'] as const
}

export function getDeleteApiV1TenantTenantIdPoolGroupPoolGroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TenantTenantIdPoolGroupPoolGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .PoolGroup(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TenantTenantIdPoolGroupPoolGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['delete']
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
  const mutationDefaults = getDeleteApiV1TenantTenantIdPoolGroupPoolGroupNameMutationOptions<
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

export function getPatchApiV1TenantTenantIdPoolGroupPoolGroupNameMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/PoolGroup/{poolGroupName}', 'PATCH'] as const
}

export function getPatchApiV1TenantTenantIdPoolGroupPoolGroupNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1TenantTenantIdPoolGroupPoolGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .PoolGroup(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1TenantTenantIdPoolGroupPoolGroupName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.tenant>['PoolGroup']>['patch']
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
  const mutationDefaults = getPatchApiV1TenantTenantIdPoolGroupPoolGroupNameMutationOptions<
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

export function getApiV1TenantTenantIdPoolPoolNameVmQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
) {
  return [
    'api',
    '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1TenantTenantIdPoolPoolNameVmQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TenantTenantIdPoolPoolNameVmQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .pool(toValue(params2))
        .Vm.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TenantTenantIdPoolPoolNameVm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TenantTenantIdPoolPoolNameVmQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TenantTenantIdPoolPoolNameVmQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tenant(toValue(params))
          .pool(toValue(params2))
          .Vm.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1TenantTenantIdPoolPoolNameVmVmNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1TenantTenantIdPoolPoolNameVmVmNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1TenantTenantIdPoolPoolNameVmVmNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .pool(toValue(params2))
        .Vm(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TenantTenantIdPoolPoolNameVmVmName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TenantTenantIdPoolPoolNameVmVmNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1TenantTenantIdPoolPoolNameVmVmNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tenant(toValue(params))
          .pool(toValue(params2))
          .Vm(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TenantTenantIdPoolPoolNameVmVmNameMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}', 'PUT'] as const
}

export function getPutApiV1TenantTenantIdPoolPoolNameVmVmNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TenantTenantIdPoolPoolNameVmVmNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .pool(toValue(params2))
        .Vm(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TenantTenantIdPoolPoolNameVmVmName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['put']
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
  const mutationDefaults = getPutApiV1TenantTenantIdPoolPoolNameVmVmNameMutationOptions<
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

export function getDeleteApiV1TenantTenantIdPoolPoolNameVmVmNameMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}', 'DELETE'] as const
}

export function getDeleteApiV1TenantTenantIdPoolPoolNameVmVmNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TenantTenantIdPoolPoolNameVmVmNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .pool(toValue(params2))
        .Vm(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TenantTenantIdPoolPoolNameVmVmName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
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
  const mutationDefaults = getDeleteApiV1TenantTenantIdPoolPoolNameVmVmNameMutationOptions<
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

export function getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStartMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/start', 'POST'] as const
}

export function getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStartMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['start']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['start']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['start']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['start']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .pool(toValue(params2))
        .Vm(toValue(params3))
        .start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TenantTenantIdPoolPoolNameVmVmNameStart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['start']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
                >['start']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['start']['post']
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
  const mutationDefaults = getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStartMutationOptions<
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

export function getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStopMutationKey() {
  return ['api', '/api/v1/tenant/{tenantId}/pool/{poolName}/Vm/{vmName}/stop', 'POST'] as const
}

export function getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStopMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
          >['stop']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['stop']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['stop']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tenant(toValue(params))
        .pool(toValue(params2))
        .Vm(toValue(params3))
        .stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TenantTenantIdPoolPoolNameVmVmNameStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
        >['stop']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tenant>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.tenant>['pool']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
                >['stop']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.tenant>['pool']>['Vm']
              >['stop']['post']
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
  const mutationDefaults = getPostApiV1TenantTenantIdPoolPoolNameVmVmNameStopMutationOptions<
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

export function getPostApiV2PrebuildsDeleteMutationKey() {
  return ['api', '/api/v2/prebuilds/delete', 'POST'] as const
}

export function getPostApiV2PrebuildsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.prebuilds.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.prebuilds.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.prebuilds.delete.post>[0]
      options?: Parameters<typeof client.api.v2.prebuilds.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PrebuildsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.prebuilds.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PrebuildsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.prebuilds.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.prebuilds.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.prebuilds.delete.post>[0]
            options?: Parameters<typeof client.api.v2.prebuilds.delete.post>[1]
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
  const mutationDefaults = getPostApiV2PrebuildsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameMutationKey() {
  return ['api', '/api/v2/prebuilds/repository/{repoId}/branch/{branchName}', 'DELETE'] as const
}

export function getDeleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.prebuilds.repository>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.prebuilds
        .repository(toValue(params))
        .branch(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2PrebuildsRepositoryRepoIdBranchBranchName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.prebuilds.repository>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v2.prebuilds.repository>['branch']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v2.prebuilds.repository>['branch']>['delete']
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
  const mutationDefaults = getDeleteApiV2PrebuildsRepositoryRepoIdBranchBranchNameMutationOptions<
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

export function getPostApiV2PrebuildsTemplatesMutationKey() {
  return ['api', '/api/v2/prebuilds/templates', 'POST'] as const
}

export function getPostApiV2PrebuildsTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.prebuilds.templates.post>[0]
      options?: Parameters<typeof client.api.v2.prebuilds.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PrebuildsTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.prebuilds.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PrebuildsTemplates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.prebuilds.templates.post>[0]
            options?: Parameters<typeof client.api.v2.prebuilds.templates.post>[1]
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
  const mutationDefaults = getPostApiV2PrebuildsTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.prebuilds.templates.skus.repo>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
      >['location']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
          >['hash']
        >['location']
      >['devcontainerpath']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
          >['hash']
        >['location']
      >['devcontainerpath']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v2/prebuilds/templates/skus/repo/{repoId}/branch/{branchName}/hash/{prebuildHash}/location/{location}/devcontainerpath/{devContainerPath}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.prebuilds.templates.skus.repo>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
      >['location']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
          >['hash']
        >['location']
      >['devcontainerpath']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
          >['hash']
        >['location']
      >['devcontainerpath']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.prebuilds.templates.skus
        .repo(toValue(params))
        .branch(toValue(params2))
        .hash(toValue(params3))
        .location(toValue(params4))
        .devcontainerpath(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
              >['hash']
            >['location']
          >['devcontainerpath']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
              >['hash']
            >['location']
          >['devcontainerpath']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.prebuilds.templates.skus.repo>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']>['hash']
      >['location']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
          >['hash']
        >['location']
      >['devcontainerpath']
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
                    ReturnType<
                      ReturnType<
                        ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
                      >['hash']
                    >['location']
                  >['devcontainerpath']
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
                    ReturnType<
                      ReturnType<
                        ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
                      >['hash']
                    >['location']
                  >['devcontainerpath']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v2.prebuilds.templates.skus.repo>['branch']
            >['hash']
          >['location']
        >['devcontainerpath']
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
        getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPathQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.prebuilds.templates.skus
          .repo(toValue(params))
          .branch(toValue(params2))
          .hash(toValue(params3))
          .location(toValue(params4))
          .devcontainerpath(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV2PrebuildsTemplatesUpdatemaxversionsMutationKey() {
  return ['api', '/api/v2/prebuilds/templates/updatemaxversions', 'POST'] as const
}

export function getPostApiV2PrebuildsTemplatesUpdatemaxversionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[0]
      options?: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PrebuildsTemplatesUpdatemaxversionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.prebuilds.templates.updatemaxversions.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PrebuildsTemplatesUpdatemaxversions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[0]
            options?: Parameters<typeof client.api.v2.prebuilds.templates.updatemaxversions.post>[1]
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
  const mutationDefaults = getPostApiV2PrebuildsTemplatesUpdatemaxversionsMutationOptions<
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

export function getPostApiV2PrebuildsTemplatesTemplateIdUpdatestatusMutationKey() {
  return ['api', '/api/v2/prebuilds/templates/{templateId}/updatestatus', 'POST'] as const
}

export function getPostApiV2PrebuildsTemplatesTemplateIdUpdatestatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v2.prebuilds.templates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2PrebuildsTemplatesTemplateIdUpdatestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.prebuilds
        .templates(toValue(params))
        .updatestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2PrebuildsTemplatesTemplateIdUpdatestatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.prebuilds.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v2.prebuilds.templates>['updatestatus']['post']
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
  const mutationDefaults = getPostApiV2PrebuildsTemplatesTemplateIdUpdatestatusMutationOptions<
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

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getInternalNetmonCorrelationQueryKey(
  options?: Parameters<typeof client.internal.Netmon.correlation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['internal', '/internal/Netmon/correlation', keyArgs] as const
}

export function getInternalNetmonCorrelationQueryOptions(
  options?: Parameters<typeof client.internal.Netmon.correlation.get>[0],
) {
  return {
    queryKey: getInternalNetmonCorrelationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.internal.Netmon.correlation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInternalNetmonCorrelation<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.internal.Netmon.correlation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInternalNetmonCorrelationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.Netmon.correlation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInternalNetmonCorrelationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.internal.Netmon.correlation.get({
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

export function getTunnelauthQueryKey(options?: Parameters<typeof client.tunnelauth.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tunnelauth', '/tunnelauth', keyArgs] as const
}

export function getTunnelauthQueryOptions(options?: Parameters<typeof client.tunnelauth.get>[0]) {
  return {
    queryKey: getTunnelauthQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tunnelauth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTunnelauth<
  TData = Extract<Awaited<ReturnType<typeof client.tunnelauth.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tunnelauth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tunnelauth.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tunnelauth.get>>, { error: null }>['data'],
          ReturnType<typeof getTunnelauthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tunnelauth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTunnelauthQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tunnelauth.get({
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

export function getPostTunnelauthMutationKey() {
  return ['tunnelauth', '/tunnelauth', 'POST'] as const
}

export function getPostTunnelauthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tunnelauth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tunnelauth.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tunnelauth.post>[0]
      options?: Parameters<typeof client.tunnelauth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTunnelauthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tunnelauth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTunnelauth<
  TError = Exclude<Awaited<ReturnType<typeof client.tunnelauth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tunnelauth.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.tunnelauth.post>[0]
            options?: Parameters<typeof client.tunnelauth.post>[1]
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
  const mutationDefaults = getPostTunnelauthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWarmupQueryKey() {
  return ['warmup', '/warmup'] as const
}

export function getWarmupQueryOptions(options?: Parameters<typeof client.warmup.get>[0]) {
  return {
    queryKey: getWarmupQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.warmup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWarmup<
  TData = Extract<Awaited<ReturnType<typeof client.warmup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.warmup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.warmup.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.warmup.get>>, { error: null }>['data'],
          ReturnType<typeof getWarmupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.warmup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWarmupQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.warmup.get({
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
