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

export function getApiV1CompanyAnnouncementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.announcement>[0]>,
) {
  return ['api', '/api/v1/company/announcement/{id}', toValue(params)] as const
}

export function getApiV1CompanyAnnouncementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.announcement>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.company.announcement>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyAnnouncementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company
        .announcement(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyAnnouncementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.announcement>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.announcement>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyAnnouncementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.announcement>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyAnnouncementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company
          .announcement(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CompanyDeepsearchIsinMutationKey() {
  return ['api', '/api/v1/company/deepsearch/isin', 'POST'] as const
}

export function getPostApiV1CompanyDeepsearchIsinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[0]
      options?: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyDeepsearchIsinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.deepsearch.isin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyDeepsearchIsin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company.deepsearch.isin.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[0]
            options?: Parameters<typeof client.api.v1.company.deepsearch.isin.post>[1]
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
  const mutationDefaults = getPostApiV1CompanyDeepsearchIsinMutationOptions<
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

export function getApiV1CompanyDeepsearchLeiNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.deepsearch.lei>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/deepsearch/lei/{number}', toValue(params), keyArgs] as const
}

export function getApiV1CompanyDeepsearchLeiNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.deepsearch.lei>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyDeepsearchLeiNumberQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.deepsearch
        .lei(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyDeepsearchLeiNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.deepsearch.lei>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyDeepsearchLeiNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.deepsearch.lei>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyDeepsearchLeiNumberQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.deepsearch
          .lei(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CompanyDeepsearchNameCountryNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.deepsearch.name>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0]
  >,
) {
  return [
    'api',
    '/api/v1/company/deepsearch/name/{country}/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1CompanyDeepsearchNameCountryNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.deepsearch.name>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyDeepsearchNameCountryNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.deepsearch
        .name(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyDeepsearchNameCountryName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.deepsearch.name>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.company.deepsearch.name>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyDeepsearchNameCountryNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.name>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyDeepsearchNameCountryNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.deepsearch
          .name(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CompanyDeepsearchNumberCountryNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.deepsearch.number>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0]
  >,
) {
  return [
    'api',
    '/api/v1/company/deepsearch/number/{country}/{number}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1CompanyDeepsearchNumberCountryNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.deepsearch.number>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyDeepsearchNumberCountryNumberQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.deepsearch
        .number(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyDeepsearchNumberCountryNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.deepsearch.number>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.company.deepsearch.number>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyDeepsearchNumberCountryNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.deepsearch.number>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1CompanyDeepsearchNumberCountryNumberQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.deepsearch
          .number(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CompanyMonitoringChangeTypesQueryKey() {
  return ['api', '/api/v1/company/monitoring/changeTypes'] as const
}

export function getApiV1CompanyMonitoringChangeTypesQueryOptions(
  options?: Parameters<typeof client.api.v1.company.monitoring.changeTypes.get>[0],
) {
  return {
    queryKey: getApiV1CompanyMonitoringChangeTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.monitoring.changeTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyMonitoringChangeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company.monitoring.changeTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyMonitoringChangeTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.company.monitoring.changeTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CompanyMonitoringChangeTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.monitoring.changeTypes.get({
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

export function getApiV1CompanyMonitoringListQueryKey() {
  return ['api', '/api/v1/company/monitoring/list'] as const
}

export function getApiV1CompanyMonitoringListQueryOptions(
  options?: Parameters<typeof client.api.v1.company.monitoring.list.get>[0],
) {
  return {
    queryKey: getApiV1CompanyMonitoringListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.monitoring.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyMonitoringList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company.monitoring.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyMonitoringListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.company.monitoring.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CompanyMonitoringListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.monitoring.list.get({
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

export function getApiV1CompanyMonitoringListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.monitoring.list>[0]>,
) {
  return ['api', '/api/v1/company/monitoring/list/{id}', toValue(params)] as const
}

export function getApiV1CompanyMonitoringListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.monitoring.list>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyMonitoringListIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.monitoring
        .list(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyMonitoringListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.monitoring.list>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyMonitoringListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyMonitoringListIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.monitoring
          .list(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CompanyMonitoringRegisterIdMutationKey() {
  return ['api', '/api/v1/company/monitoring/register/{id}', 'POST'] as const
}

export function getPostApiV1CompanyMonitoringRegisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.monitoring.register>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyMonitoringRegisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.monitoring
        .register(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyMonitoringRegisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.monitoring.register>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.company.monitoring.register>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.company.monitoring.register>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.company.monitoring.register>['post']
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
  const mutationDefaults = getPostApiV1CompanyMonitoringRegisterIdMutationOptions<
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

export function getPostApiV1CompanyMonitoringUnregisterIdMutationKey() {
  return ['api', '/api/v1/company/monitoring/unregister/{id}', 'POST'] as const
}

export function getPostApiV1CompanyMonitoringUnregisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.monitoring.unregister>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyMonitoringUnregisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.monitoring
        .unregister(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyMonitoringUnregisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.monitoring.unregister>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.company.monitoring.unregister>['post']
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
  const mutationDefaults = getPostApiV1CompanyMonitoringUnregisterIdMutationOptions<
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

export function getApiV1CompanyNotificationListQueryKey() {
  return ['api', '/api/v1/company/notification/list'] as const
}

export function getApiV1CompanyNotificationListQueryOptions(
  options?: Parameters<typeof client.api.v1.company.notification.list.get>[0],
) {
  return {
    queryKey: getApiV1CompanyNotificationListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.notification.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyNotificationList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company.notification.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyNotificationListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.company.notification.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CompanyNotificationListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.notification.list.get({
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

export function getApiV1CompanyNotificationListIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.notification.list>[0]>,
) {
  return ['api', '/api/v1/company/notification/list/{id}', toValue(params)] as const
}

export function getApiV1CompanyNotificationListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.notification.list>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.company.notification.list>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyNotificationListIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.notification
        .list(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyNotificationListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.notification.list>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.list>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyNotificationListIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.notification.list>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyNotificationListIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.notification
          .list(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CompanyNotificationRegisterIdMutationKey() {
  return ['api', '/api/v1/company/notification/register/{id}', 'POST'] as const
}

export function getPostApiV1CompanyNotificationRegisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.notification.register>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.company.notification.register>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.company.notification.register>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyNotificationRegisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.notification
        .register(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyNotificationRegisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.notification.register>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.company.notification.register>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.company.notification.register>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.company.notification.register>['post']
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
  const mutationDefaults = getPostApiV1CompanyNotificationRegisterIdMutationOptions<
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

export function getPostApiV1CompanyNotificationUnregisterIdMutationKey() {
  return ['api', '/api/v1/company/notification/unregister/{id}', 'POST'] as const
}

export function getPostApiV1CompanyNotificationUnregisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.notification.unregister>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.company.notification.unregister>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyNotificationUnregisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company.notification
        .unregister(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyNotificationUnregisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.notification.unregister>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.company.notification.unregister>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.company.notification.unregister>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.company.notification.unregister>['post']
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
  const mutationDefaults = getPostApiV1CompanyNotificationUnregisterIdMutationOptions<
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

export function getApiV1CompanySearchNameCountryNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search.name>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/company/search/name/{country}/{name}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1CompanySearchNameCountryNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search.name>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1CompanySearchNameCountryNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.search
        .name(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanySearchNameCountryName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search.name>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company.search.name>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanySearchNameCountryNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company.search.name>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1CompanySearchNameCountryNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.search
          .name(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CompanySearchNumberCountryNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search.number>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/company/search/number/{country}/{number}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1CompanySearchNumberCountryNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search.number>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1CompanySearchNumberCountryNumberQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company.search
        .number(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanySearchNumberCountryNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search.number>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company.search.number>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanySearchNumberCountryNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.company.search.number>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1CompanySearchNumberCountryNumberQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company.search
          .number(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CompanySearchCountryMutationKey() {
  return ['api', '/api/v1/company/search/{country}', 'POST'] as const
}

export function getPostApiV1CompanySearchCountryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanySearchCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company
        .search(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanySearchCountry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.company.search>['post']>[1]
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
  const mutationDefaults = getPostApiV1CompanySearchCountryMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1CompanyIdAnnouncementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company/{id}/announcements', toValue(params), keyArgs] as const
}

export function getApiV1CompanyIdAnnouncementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyIdAnnouncementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .company(toValue(params))
        .announcements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyIdAnnouncements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company>['announcements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyIdAnnouncementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company>['announcements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyIdAnnouncementsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .company(toValue(params))
          .announcements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CompanyIdSuperCountryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company>['super']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/company/{id}/super/{country}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1CompanyIdSuperCountryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company>['super']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyIdSuperCountryQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .company(toValue(params))
        .super(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyIdSuperCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company>['super']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyIdSuperCountryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>['super']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1CompanyIdSuperCountryQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .company(toValue(params))
          .super(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CompanyIdDatasetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/company/{id}/{dataset}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1CompanyIdDatasetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyIdDatasetQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .company(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyIdDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.company>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyIdDatasetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.company>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyIdDatasetQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .company(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1EinVerificationBasicCheckQueryKey(
  options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ein-verification/basic-check', keyArgs] as const
}

export function getApiV1EinVerificationBasicCheckQueryOptions(
  options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0],
) {
  return {
    queryKey: getApiV1EinVerificationBasicCheckQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['ein-verification']['basic-check'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EinVerificationBasicCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['basic-check']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EinVerificationBasicCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['ein-verification']['basic-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EinVerificationBasicCheckQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['ein-verification']['basic-check'].get({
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

export function getApiV1EinVerificationComprehensiveCheckQueryKey(
  options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ein-verification/comprehensive-check', keyArgs] as const
}

export function getApiV1EinVerificationComprehensiveCheckQueryOptions(
  options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0],
) {
  return {
    queryKey: getApiV1EinVerificationComprehensiveCheckQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['ein-verification']['comprehensive-check'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EinVerificationComprehensiveCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EinVerificationComprehensiveCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['ein-verification']['comprehensive-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EinVerificationComprehensiveCheckQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['ein-verification']['comprehensive-check'].get({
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

export function getApiV1EinVerificationLookupQueryKey(
  options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/ein-verification/lookup', keyArgs] as const
}

export function getApiV1EinVerificationLookupQueryOptions(
  options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0],
) {
  return {
    queryKey: getApiV1EinVerificationLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['ein-verification'].lookup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EinVerificationLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['ein-verification']['lookup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EinVerificationLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['ein-verification']['lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EinVerificationLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['ein-verification'].lookup.get({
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

export function getPostApiV1IbanVerificationCheckIbanMutationKey() {
  return ['api', '/api/v1/iban-verification/check-iban', 'POST'] as const
}

export function getPostApiV1IbanVerificationCheckIbanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IbanVerificationCheckIbanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['iban-verification']['check-iban'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IbanVerificationCheckIban<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['iban-verification']['check-iban']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['iban-verification']['check-iban']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1)['iban-verification']['check-iban']['post']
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
  const mutationDefaults = getPostApiV1IbanVerificationCheckIbanMutationOptions<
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

export function getPostApiV1IbanVerificationComprehensiveCheckIbanMutationKey() {
  return ['api', '/api/v1/iban-verification/comprehensive-check-iban', 'POST'] as const
}

export function getPostApiV1IbanVerificationComprehensiveCheckIbanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
      >[0]
      options?: Parameters<
        (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IbanVerificationComprehensiveCheckIbanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['iban-verification'][
        'comprehensive-check-iban'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IbanVerificationComprehensiveCheckIban<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']>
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
                (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.v1)['iban-verification']['comprehensive-check-iban']['post']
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
  const mutationDefaults = getPostApiV1IbanVerificationComprehensiveCheckIbanMutationOptions<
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

export function getPostApiV1NifVerificationBasicCheckCountryMutationKey() {
  return ['api', '/api/v1/nif-verification/basic-check/{country}', 'POST'] as const
}

export function getPostApiV1NifVerificationBasicCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['nif-verification']['basic-check']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NifVerificationBasicCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['nif-verification']
        ['basic-check'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NifVerificationBasicCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['nif-verification']['basic-check']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['nif-verification']['basic-check']>['post']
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
  const mutationDefaults = getPostApiV1NifVerificationBasicCheckCountryMutationOptions<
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

export function getPostApiV1NifVerificationComprehensiveCheckCountryMutationKey() {
  return ['api', '/api/v1/nif-verification/comprehensive-check/{country}', 'POST'] as const
}

export function getPostApiV1NifVerificationComprehensiveCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['nif-verification']['comprehensive-check']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NifVerificationComprehensiveCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['nif-verification']
        ['comprehensive-check'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NifVerificationComprehensiveCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['nif-verification']['comprehensive-check']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.v1)['nif-verification']['comprehensive-check']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['nif-verification']['comprehensive-check']>['post']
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
  const mutationDefaults = getPostApiV1NifVerificationComprehensiveCheckCountryMutationOptions<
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

export function getApiV1PepsanctionMonitorListQueryKey() {
  return ['api', '/api/v1/pepsanction/monitor/list'] as const
}

export function getApiV1PepsanctionMonitorListQueryOptions(
  options?: Parameters<typeof client.api.v1.pepsanction.monitor.list.get>[0],
) {
  return {
    queryKey: getApiV1PepsanctionMonitorListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.pepsanction.monitor.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PepsanctionMonitorList<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.pepsanction.monitor.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PepsanctionMonitorListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.pepsanction.monitor.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PepsanctionMonitorListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.pepsanction.monitor.list.get({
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

export function getPostApiV1PepsanctionMonitorUnregisterIdMutationKey() {
  return ['api', '/api/v1/pepsanction/monitor/unregister/{id}', 'POST'] as const
}

export function getPostApiV1PepsanctionMonitorUnregisterIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.pepsanction.monitor.unregister>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PepsanctionMonitorUnregisterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.pepsanction.monitor
        .unregister(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PepsanctionMonitorUnregisterId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.pepsanction.monitor.unregister>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.pepsanction.monitor.unregister>['post']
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
  const mutationDefaults = getPostApiV1PepsanctionMonitorUnregisterIdMutationOptions<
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

export function getPostApiV1PepsanctionMonitorUpdateIdMutationKey() {
  return ['api', '/api/v1/pepsanction/monitor/update/{id}', 'POST'] as const
}

export function getPostApiV1PepsanctionMonitorUpdateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.pepsanction.monitor.update>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PepsanctionMonitorUpdateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.pepsanction.monitor
        .update(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PepsanctionMonitorUpdateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.pepsanction.monitor.update>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.pepsanction.monitor.update>['post']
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
  const mutationDefaults = getPostApiV1PepsanctionMonitorUpdateIdMutationOptions<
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

export function getPostApiV1PepsanctionOrderTypeSearchMutationKey() {
  return ['api', '/api/v1/pepsanction/order/{type}/{search}', 'POST'] as const
}

export function getPostApiV1PepsanctionOrderTypeSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.pepsanction.order>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.pepsanction.order>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PepsanctionOrderTypeSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.pepsanction
        .order(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PepsanctionOrderTypeSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.pepsanction.order>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.pepsanction.order>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.pepsanction.order>>['post']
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
  const mutationDefaults = getPostApiV1PepsanctionOrderTypeSearchMutationOptions<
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

export function getApiV1PepsanctionRetrieveIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.pepsanction.retrieve>[0]>,
) {
  return ['api', '/api/v1/pepsanction/retrieve/{id}', toValue(params)] as const
}

export function getApiV1PepsanctionRetrieveIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.pepsanction.retrieve>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PepsanctionRetrieveIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.pepsanction
        .retrieve(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PepsanctionRetrieveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.pepsanction.retrieve>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PepsanctionRetrieveIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.pepsanction.retrieve>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PepsanctionRetrieveIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.pepsanction
          .retrieve(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ProductAvailabilitySkuSubjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.availability>>[0]>,
) {
  return [
    'api',
    '/api/v1/product/availability/{sku}/{subjectId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1ProductAvailabilitySkuSubjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.availability>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProductAvailabilitySkuSubjectIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.product
        .availability(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProductAvailabilitySkuSubjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.availability>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.availability>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProductAvailabilitySkuSubjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.product.availability>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProductAvailabilitySkuSubjectIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.product
          .availability(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ProductCatalogCountryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.catalog>[0]>,
) {
  return ['api', '/api/v1/product/catalog/{country}', toValue(params)] as const
}

export function getApiV1ProductCatalogCountryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.catalog>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.product.catalog>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProductCatalogCountryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.product
        .catalog(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProductCatalogCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.catalog>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product.catalog>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProductCatalogCountryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.catalog>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProductCatalogCountryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.product
          .catalog(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ProductNotifierNotifierIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.notifier>[0]>,
) {
  return ['api', '/api/v1/product/notifier/{notifierId}', toValue(params)] as const
}

export function getApiV1ProductNotifierNotifierIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.notifier>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.product.notifier>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProductNotifierNotifierIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.product
        .notifier(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProductNotifierNotifierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.notifier>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product.notifier>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProductNotifierNotifierIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.notifier>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProductNotifierNotifierIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.product
          .notifier(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1ProductNotifierOrderIdTypeUriMutationKey() {
  return ['api', '/api/v1/product/notifier/{orderId}/{type}/{uri}', 'POST'] as const
}

export function getPostApiV1ProductNotifierOrderIdTypeUriMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.notifier>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.notifier>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductNotifierOrderIdTypeUriMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product
        .notifier(toValue(params))(toValue(params2))(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductNotifierOrderIdTypeUri<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.notifier>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.notifier>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.notifier>>>['post']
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
  const mutationDefaults = getPostApiV1ProductNotifierOrderIdTypeUriMutationOptions<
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

export function getPostApiV1ProductOrderConciergeMutationKey() {
  return ['api', '/api/v1/product/order/concierge', 'POST'] as const
}

export function getPostApiV1ProductOrderConciergeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.product.order.concierge.post>[0]
      options?: Parameters<typeof client.api.v1.product.order.concierge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductOrderConciergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product.order.concierge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductOrderConcierge<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.product.order.concierge.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.product.order.concierge.post>[0]
            options?: Parameters<typeof client.api.v1.product.order.concierge.post>[1]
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
  const mutationDefaults = getPostApiV1ProductOrderConciergeMutationOptions<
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

export function getPostApiV1ProductOrderUboMutationKey() {
  return ['api', '/api/v1/product/order/ubo', 'POST'] as const
}

export function getPostApiV1ProductOrderUboMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.product.order.ubo.post>[0]
      options?: Parameters<typeof client.api.v1.product.order.ubo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductOrderUboMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product.order.ubo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductOrderUbo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.product.order.ubo.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.product.order.ubo.post>[0]
            options?: Parameters<typeof client.api.v1.product.order.ubo.post>[1]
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
  const mutationDefaults = getPostApiV1ProductOrderUboMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ProductOrderSkuOptionSubjectIdMutationKey() {
  return ['api', '/api/v1/product/order/{sku}/{option}/{subjectId}', 'POST'] as const
}

export function getPostApiV1ProductOrderSkuOptionSubjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.order>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.order>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductOrderSkuOptionSubjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product
        .order(toValue(params))(toValue(params2))(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductOrderSkuOptionSubjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.order>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.order>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>>['post']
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
  const mutationDefaults = getPostApiV1ProductOrderSkuOptionSubjectIdMutationOptions<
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

export function getPostApiV1ProductOrderSkuSubjectIdMutationKey() {
  return ['api', '/api/v1/product/order/{sku}/{subjectId}', 'POST'] as const
}

export function getPostApiV1ProductOrderSkuSubjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.order>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.order>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductOrderSkuSubjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product
        .order(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductOrderSkuSubjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.order>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.order>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.product.order>>['post']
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
  const mutationDefaults = getPostApiV1ProductOrderSkuSubjectIdMutationOptions<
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

export function getApiV1ProductSearchSubjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.search>[0]>,
) {
  return ['api', '/api/v1/product/search/{subjectId}', toValue(params)] as const
}

export function getApiV1ProductSearchSubjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.product.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProductSearchSubjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.product
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProductSearchSubjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProductSearchSubjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProductSearchSubjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.product
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ProductStatusOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.status>[0]>,
) {
  return ['api', '/api/v1/product/status/{orderId}', toValue(params)] as const
}

export function getApiV1ProductStatusOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.status>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.product.status>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProductStatusOrderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.product
        .status(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProductStatusOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.status>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product.status>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProductStatusOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProductStatusOrderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.product
          .status(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1ProductUpdateActionOrderIdMutationKey() {
  return ['api', '/api/v1/product/update/{action}/{orderId}', 'POST'] as const
}

export function getPostApiV1ProductUpdateActionOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.update>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.update>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductUpdateActionOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.product
        .update(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductUpdateActionOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product.update>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.product.update>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.product.update>>['post']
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
  const mutationDefaults = getPostApiV1ProductUpdateActionOrderIdMutationOptions<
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

export function getApiV1ProductOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product>[0]>,
) {
  return ['api', '/api/v1/product/{orderId}', toValue(params)] as const
}

export function getApiV1ProductOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.product>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProductOrderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .product(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProductOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.product>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.product>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProductOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.product>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProductOrderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .product(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1SystemCountriesQueryKey() {
  return ['api', '/api/v1/system/countries'] as const
}

export function getApiV1SystemCountriesQueryOptions(
  options?: Parameters<typeof client.api.v1.system.countries.get>[0],
) {
  return {
    queryKey: getApiV1SystemCountriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemCountries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.countries.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemCountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SystemCountriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system.countries.get({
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

export function getApiV1SystemHealthQueryKey() {
  return ['api', '/api/v1/system/health'] as const
}

export function getApiV1SystemHealthQueryOptions(
  options?: Parameters<typeof client.api.v1.system.health.get>[0],
) {
  return {
    queryKey: getApiV1SystemHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SystemHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system.health.get({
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

export function getApiV1SystemPricelistQueryKey() {
  return ['api', '/api/v1/system/pricelist'] as const
}

export function getApiV1SystemPricelistQueryOptions(
  options?: Parameters<typeof client.api.v1.system.pricelist.get>[0],
) {
  return {
    queryKey: getApiV1SystemPricelistQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system.pricelist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemPricelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.pricelist.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemPricelistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.pricelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SystemPricelistQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system.pricelist.get({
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

export function getApiV1TinVerificationBasicCheckQueryKey(
  options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tin-verification/basic-check', keyArgs] as const
}

export function getApiV1TinVerificationBasicCheckQueryOptions(
  options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0],
) {
  return {
    queryKey: getApiV1TinVerificationBasicCheckQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['tin-verification']['basic-check'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TinVerificationBasicCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['basic-check']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TinVerificationBasicCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['tin-verification']['basic-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TinVerificationBasicCheckQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['tin-verification']['basic-check'].get({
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

export function getApiV1TinVerificationComprehensiveCheckQueryKey(
  options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tin-verification/comprehensive-check', keyArgs] as const
}

export function getApiV1TinVerificationComprehensiveCheckQueryOptions(
  options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0],
) {
  return {
    queryKey: getApiV1TinVerificationComprehensiveCheckQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['tin-verification']['comprehensive-check'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TinVerificationComprehensiveCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TinVerificationComprehensiveCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['tin-verification']['comprehensive-check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TinVerificationComprehensiveCheckQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['tin-verification']['comprehensive-check'].get({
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

export function getApiV1TinVerificationNameLookupQueryKey(
  options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tin-verification/name-lookup', keyArgs] as const
}

export function getApiV1TinVerificationNameLookupQueryOptions(
  options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0],
) {
  return {
    queryKey: getApiV1TinVerificationNameLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['tin-verification']['name-lookup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TinVerificationNameLookup<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TinVerificationNameLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['tin-verification']['name-lookup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TinVerificationNameLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['tin-verification']['name-lookup'].get({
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

export function getPostApiV1VatVerificationBasicCheckCountryMutationKey() {
  return ['api', '/api/v1/vat-verification/basic-check/{country}', 'POST'] as const
}

export function getPostApiV1VatVerificationBasicCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['vat-verification']['basic-check']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VatVerificationBasicCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['vat-verification']
        ['basic-check'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VatVerificationBasicCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['vat-verification']['basic-check']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['basic-check']>['post']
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
  const mutationDefaults = getPostApiV1VatVerificationBasicCheckCountryMutationOptions<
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

export function getPostApiV1VatVerificationComprehensiveCheckCountryMutationKey() {
  return ['api', '/api/v1/vat-verification/comprehensive-check/{country}', 'POST'] as const
}

export function getPostApiV1VatVerificationComprehensiveCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['vat-verification']['comprehensive-check']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VatVerificationComprehensiveCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['vat-verification']
        ['comprehensive-check'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VatVerificationComprehensiveCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['vat-verification']['comprehensive-check']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.v1)['vat-verification']['comprehensive-check']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['comprehensive-check']>['post']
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
  const mutationDefaults = getPostApiV1VatVerificationComprehensiveCheckCountryMutationOptions<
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

export function getPostApiV1VatVerificationLeveltwoCheckCountryMutationKey() {
  return ['api', '/api/v1/vat-verification/leveltwo-check/{country}', 'POST'] as const
}

export function getPostApiV1VatVerificationLeveltwoCheckCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['vat-verification']['leveltwo-check']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VatVerificationLeveltwoCheckCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['vat-verification']
        ['leveltwo-check'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VatVerificationLeveltwoCheckCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['vat-verification']['leveltwo-check']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['leveltwo-check']>['post']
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
  const mutationDefaults = getPostApiV1VatVerificationLeveltwoCheckCountryMutationOptions<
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

export function getPostApiV1VatVerificationLookupCountryMutationKey() {
  return ['api', '/api/v1/vat-verification/lookup/{country}', 'POST'] as const
}

export function getPostApiV1VatVerificationLookupCountryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['vat-verification']['lookup']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VatVerificationLookupCountryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['vat-verification']
        .lookup(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VatVerificationLookupCountry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['vat-verification']['lookup']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1)['vat-verification']['lookup']>['post']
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
  const mutationDefaults = getPostApiV1VatVerificationLookupCountryMutationOptions<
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
