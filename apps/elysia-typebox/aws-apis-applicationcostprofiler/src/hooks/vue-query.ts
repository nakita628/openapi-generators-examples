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

export function getImportApplicationUsageKey() {
  return ['importApplicationUsage'] as const
}

export function getReportDefinitionKey() {
  return ['reportDefinition'] as const
}

export function getReportDefinitionReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reportDefinition>[0]>,
) {
  return ['reportDefinition', '/reportDefinition/{reportId}', toValue(params)] as const
}

export function getReportDefinitionReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reportDefinition>[0]>,
  options?: Parameters<ReturnType<typeof client.reportDefinition>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportDefinitionReportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .reportDefinition(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportDefinitionReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reportDefinition>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportDefinitionReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reportDefinition>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportDefinitionReportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .reportDefinition(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutReportDefinitionReportIdMutationKey() {
  return ['reportDefinition', '/reportDefinition/{reportId}', 'PUT'] as const
}

export function getPutReportDefinitionReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.reportDefinition>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.reportDefinition>['put']>[0]
      options?: Parameters<ReturnType<typeof client.reportDefinition>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReportDefinitionReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reportDefinition(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutReportDefinitionReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reportDefinition>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.reportDefinition>['put']>[0]
            options?: Parameters<ReturnType<typeof client.reportDefinition>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutReportDefinitionReportIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteReportDefinitionReportIdMutationKey() {
  return ['reportDefinition', '/reportDefinition/{reportId}', 'DELETE'] as const
}

export function getDeleteReportDefinitionReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.reportDefinition>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportDefinitionReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reportDefinition(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportDefinitionReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reportDefinition>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReportDefinitionReportIdMutationOptions<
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

export function getPostImportApplicationUsageMutationKey() {
  return ['importApplicationUsage', '/importApplicationUsage', 'POST'] as const
}

export function getPostImportApplicationUsageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.importApplicationUsage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.importApplicationUsage.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.importApplicationUsage.post>[0]
      options?: Parameters<typeof client.importApplicationUsage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostImportApplicationUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.importApplicationUsage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostImportApplicationUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.importApplicationUsage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.importApplicationUsage.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.importApplicationUsage.post>[0]
            options?: Parameters<typeof client.importApplicationUsage.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostImportApplicationUsageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportDefinitionQueryKey(
  options?: Parameters<typeof client.reportDefinition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reportDefinition', '/reportDefinition', keyArgs] as const
}

export function getReportDefinitionQueryOptions(
  options?: Parameters<typeof client.reportDefinition.get>[0],
) {
  return {
    queryKey: getReportDefinitionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reportDefinition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportDefinition<
  TData = Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
          ReturnType<typeof getReportDefinitionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reportDefinition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportDefinitionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reportDefinition.get({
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

export function getPostReportDefinitionMutationKey() {
  return ['reportDefinition', '/reportDefinition', 'POST'] as const
}

export function getPostReportDefinitionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reportDefinition.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reportDefinition.post>[0]
      options?: Parameters<typeof client.reportDefinition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reportDefinition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportDefinition<
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reportDefinition.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reportDefinition.post>[0]
            options?: Parameters<typeof client.reportDefinition.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportDefinitionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
