import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1BillTypesQueryKey(
  options?: Parameters<typeof client.api.v1.BillTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/BillTypes', keyArgs] as const
}

export function getApiV1BillTypesQueryOptions(
  options?: Parameters<typeof client.api.v1.BillTypes.get>[0],
) {
  return {
    queryKey: getApiV1BillTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.BillTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillTypes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.BillTypes.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1BillTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.BillTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BillTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.BillTypes.get({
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

export function getApiV1BillsQueryKey(options?: Parameters<typeof client.api.v1.Bills.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Bills', keyArgs] as const
}

export function getApiV1BillsQueryOptions(options?: Parameters<typeof client.api.v1.Bills.get>[0]) {
  return {
    queryKey: getApiV1BillsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Bills.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Bills<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Bills.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Bills.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.Bills.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.Bills.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1BillsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Bills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BillsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Bills.get({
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

export function getApiV1BillsBillIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
) {
  return ['api', '/api/v1/Bills/{billId}', toValue(params)] as const
}

export function getApiV1BillsBillIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillsBillIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Bills(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillsBillId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillsBillIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BillsBillIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Bills(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdNewsArticlesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Bills/{billId}/NewsArticles', toValue(params), keyArgs] as const
}

export function getApiV1BillsBillIdNewsArticlesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillsBillIdNewsArticlesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Bills(toValue(params))
        .NewsArticles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillsBillIdNewsArticles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillsBillIdNewsArticlesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['NewsArticles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BillsBillIdNewsArticlesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Bills(toValue(params))
          .NewsArticles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
) {
  return ['api', '/api/v1/Bills/{billId}/Publications', toValue(params)] as const
}

export function getApiV1BillsBillIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillsBillIdPublicationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Bills(toValue(params))
        .Publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillsBillIdPublications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillsBillIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Publications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BillsBillIdPublicationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Bills(toValue(params))
          .Publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdStagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Bills/{billId}/Stages', toValue(params), keyArgs] as const
}

export function getApiV1BillsBillIdStagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillsBillIdStagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Bills(toValue(params))
        .Stages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillsBillIdStages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillsBillIdStagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BillsBillIdStagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Bills(toValue(params))
          .Stages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdStagesBillStageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
) {
  return [
    'api',
    '/api/v1/Bills/{billId}/Stages/{billStageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1BillsBillIdStagesBillStageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillsBillIdStagesBillStageIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Bills(toValue(params))
        .Stages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillsBillIdStagesBillStageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BillsBillIdStagesBillStageIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Bills(toValue(params))
          .Stages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/Bills/{billId}/Stages/{billStageId}/Amendments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Bills(toValue(params))
        .Stages(toValue(params2))
        .Amendments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillsBillIdStagesBillStageIdAmendments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1BillsBillIdStagesBillStageIdAmendmentsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Bills(toValue(params))
          .Stages(toValue(params2))
          .Amendments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/Bills/{billId}/Stages/{billStageId}/Amendments/{amendmentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Bills(toValue(params))
        .Stages(toValue(params2))
        .Amendments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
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
                  ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Amendments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Bills(toValue(params))
          .Stages(toValue(params2))
          .Amendments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BillsBillIdStagesStageIdPublicationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
) {
  return [
    'api',
    '/api/v1/Bills/{billId}/Stages/{stageId}/Publications',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1BillsBillIdStagesStageIdPublicationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1BillsBillIdStagesStageIdPublicationsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Bills(toValue(params))
        .Stages(toValue(params2))
        .Publications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillsBillIdStagesStageIdPublications<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Bills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.Bills>['Stages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillsBillIdStagesStageIdPublicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Bills>['Stages']>['Publications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1BillsBillIdStagesStageIdPublicationsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Bills(toValue(params))
          .Stages(toValue(params2))
          .Publications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PublicationTypesQueryKey(
  options?: Parameters<typeof client.api.v1.PublicationTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/PublicationTypes', keyArgs] as const
}

export function getApiV1PublicationTypesQueryOptions(
  options?: Parameters<typeof client.api.v1.PublicationTypes.get>[0],
) {
  return {
    queryKey: getApiV1PublicationTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.PublicationTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicationTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.PublicationTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicationTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.PublicationTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PublicationTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.PublicationTypes.get({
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

export function getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Publications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/Publications/{publicationId}/Documents/{documentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Publications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Publications(toValue(params))
        .Documents(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicationsPublicationIdDocumentsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Publications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1PublicationsPublicationIdDocumentsDocumentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Publications(toValue(params))
          .Documents(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Publications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0]
  >,
) {
  return [
    'api',
    '/api/v1/Publications/{publicationId}/Documents/{documentId}/Download',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Publications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .Publications(toValue(params))
        .Documents(toValue(params2))
        .Download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicationsPublicationIdDocumentsDocumentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.Publications>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v1.Publications>['Documents']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.Publications>['Documents']
                >['Download']['get']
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
                  ReturnType<typeof client.api.v1.Publications>['Documents']
                >['Download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.Publications>['Documents']>['Download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1PublicationsPublicationIdDocumentsDocumentIdDownloadQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .Publications(toValue(params))
          .Documents(toValue(params2))
          .Download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1RssAllbillsRssQueryKey() {
  return ['api', '/api/v1/Rss/allbills.rss'] as const
}

export function getApiV1RssAllbillsRssQueryOptions(
  options?: Parameters<(typeof client.api.v1.Rss)['allbills.rss']['get']>[0],
) {
  return {
    queryKey: getApiV1RssAllbillsRssQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Rss['allbills.rss'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RssAllbillsRss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.Rss)['allbills.rss']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RssAllbillsRssQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.Rss)['allbills.rss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RssAllbillsRssQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Rss['allbills.rss'].get({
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

export function getApiV1RssPrivatebillsRssQueryKey() {
  return ['api', '/api/v1/Rss/privatebills.rss'] as const
}

export function getApiV1RssPrivatebillsRssQueryOptions(
  options?: Parameters<(typeof client.api.v1.Rss)['privatebills.rss']['get']>[0],
) {
  return {
    queryKey: getApiV1RssPrivatebillsRssQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Rss['privatebills.rss'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RssPrivatebillsRss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.Rss)['privatebills.rss']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RssPrivatebillsRssQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.Rss)['privatebills.rss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RssPrivatebillsRssQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Rss['privatebills.rss'].get({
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

export function getApiV1RssPublicbillsRssQueryKey() {
  return ['api', '/api/v1/Rss/publicbills.rss'] as const
}

export function getApiV1RssPublicbillsRssQueryOptions(
  options?: Parameters<(typeof client.api.v1.Rss)['publicbills.rss']['get']>[0],
) {
  return {
    queryKey: getApiV1RssPublicbillsRssQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Rss['publicbills.rss'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RssPublicbillsRss<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.Rss)['publicbills.rss']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RssPublicbillsRssQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.Rss)['publicbills.rss']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RssPublicbillsRssQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Rss['publicbills.rss'].get({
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

export function getApiV1SittingsQueryKey(
  options?: Parameters<typeof client.api.v1.Sittings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Sittings', keyArgs] as const
}

export function getApiV1SittingsQueryOptions(
  options?: Parameters<typeof client.api.v1.Sittings.get>[0],
) {
  return {
    queryKey: getApiV1SittingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Sittings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Sittings<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.Sittings.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1SittingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Sittings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SittingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Sittings.get({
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

export function getApiV1StagesQueryKey(options?: Parameters<typeof client.api.v1.Stages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/Stages', keyArgs] as const
}

export function getApiV1StagesQueryOptions(
  options?: Parameters<typeof client.api.v1.Stages.get>[0],
) {
  return {
    queryKey: getApiV1StagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.Stages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Stages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.Stages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.Stages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.Stages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.Stages.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1StagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.Stages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1StagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.Stages.get({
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
