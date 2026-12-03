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

export function getV1ReportQueryKey() {
  return ['v1', '/v1/report'] as const
}

export function getV1ReportQueryOptions(options?: Parameters<typeof client.v1.report.get>[0]) {
  return {
    queryKey: getV1ReportQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Report<
  TData = Extract<Awaited<ReturnType<typeof client.v1.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.report.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.report.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.report.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ReportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ReportQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.report.get({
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

export function getPostV1ReportMutationKey() {
  return ['v1', '/v1/report', 'POST'] as const
}

export function getPostV1ReportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.report.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.report.post>[0]
      options?: Parameters<typeof client.v1.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Report<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.report.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.report.post>[0]
            options?: Parameters<typeof client.v1.report.post>[1]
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
  const mutationDefaults = getPostV1ReportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.report>[0]>,
) {
  return ['v1', '/v1/report/{id}', toValue(params)] as const
}

export function getV1ReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.report>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.report>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ReportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .report(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.report>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.report>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.report>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.report>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.report>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ReportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .report(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ReportIdMutationKey() {
  return ['v1', '/v1/report/{id}', 'PUT'] as const
}

export function getPutV1ReportIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.report>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.report>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.report>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.report>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.report>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.report(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.report>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.report>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.report>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.report>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.report>['put']>[1]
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
  const mutationDefaults = getPutV1ReportIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ReportIdMutationKey() {
  return ['v1', '/v1/report/{id}', 'DELETE'] as const
}

export function getDeleteV1ReportIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.report>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.report>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.report>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.report>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.report>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.report(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.report>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.report>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.report>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.report>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.report>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ReportIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SloQueryKey() {
  return ['v1', '/v1/slo'] as const
}

export function getV1SloQueryOptions(options?: Parameters<typeof client.v1.slo.get>[0]) {
  return {
    queryKey: getV1SloQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.slo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Slo<
  TData = Extract<Awaited<ReturnType<typeof client.v1.slo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.slo.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.slo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.slo.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SloQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.slo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SloQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.slo.get({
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

export function getPostV1SloMutationKey() {
  return ['v1', '/v1/slo', 'POST'] as const
}

export function getPostV1SloMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.slo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.slo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.slo.post>[0]
      options?: Parameters<typeof client.v1.slo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SloMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.slo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Slo<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.slo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.slo.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.slo.post>[0]
            options?: Parameters<typeof client.v1.slo.post>[1]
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
  const mutationDefaults = getPostV1SloMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SloIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v1.slo>[0]>) {
  return ['v1', '/v1/slo/{id}', toValue(params)] as const
}

export function getV1SloIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.slo>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.slo>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SloIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .slo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SloId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.slo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.slo>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.slo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.slo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.slo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SloIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.slo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SloIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .slo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1SloIdMutationKey() {
  return ['v1', '/v1/slo/{id}', 'PUT'] as const
}

export function getPutV1SloIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.slo>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.slo>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.slo>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.slo>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.slo>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SloIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.slo(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SloId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.slo>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.slo>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.slo>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.slo>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.slo>['put']>[1]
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
  const mutationDefaults = getPutV1SloIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SloIdMutationKey() {
  return ['v1', '/v1/slo/{id}', 'DELETE'] as const
}

export function getDeleteV1SloIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.slo>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.slo>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.slo>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.slo>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.slo>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SloIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.slo(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SloId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.slo>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.slo>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.slo>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.slo>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.slo>['delete']>[1]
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
  const mutationDefaults = getDeleteV1SloIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
