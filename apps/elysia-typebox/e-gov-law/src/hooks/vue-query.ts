import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAttachmentKey() {
  return ['attachment'] as const
}

export function getKeywordKey() {
  return ['keyword'] as const
}

export function getLawDataKey() {
  return ['law_data'] as const
}

export function getLawFileKey() {
  return ['law_file'] as const
}

export function getLawRevisionsKey() {
  return ['law_revisions'] as const
}

export function getLawsKey() {
  return ['laws'] as const
}

export function getLawsQueryKey(options?: Parameters<typeof client.laws.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['laws', '/laws', keyArgs] as const
}

export function getLawsQueryOptions(options?: Parameters<typeof client.laws.get>[0]) {
  return {
    queryKey: getLawsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.laws.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLaws<
  TData = Extract<Awaited<ReturnType<typeof client.laws.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.laws.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.laws.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.laws.get>>, { error: null }>['data'],
          ReturnType<typeof getLawsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.laws.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLawsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.laws.get({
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

export function getLawRevisionsLawIdOrNumQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.law_revisions>[0]>,
  options?: Parameters<ReturnType<typeof client.law_revisions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['law_revisions', '/law_revisions/{law_id_or_num}', toValue(params), keyArgs] as const
}

export function getLawRevisionsLawIdOrNumQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.law_revisions>[0]>,
  options?: Parameters<ReturnType<typeof client.law_revisions>['get']>[0],
) {
  return {
    queryKey: computed(() => getLawRevisionsLawIdOrNumQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .law_revisions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLawRevisionsLawIdOrNum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.law_revisions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLawRevisionsLawIdOrNumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.law_revisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLawRevisionsLawIdOrNumQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .law_revisions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLawDataLawIdOrNumOrRevisionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.law_data>[0]>,
  options?: Parameters<ReturnType<typeof client.law_data>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['law_data', '/law_data/{law_id_or_num_or_revision_id}', toValue(params), keyArgs] as const
}

export function getLawDataLawIdOrNumOrRevisionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.law_data>[0]>,
  options?: Parameters<ReturnType<typeof client.law_data>['get']>[0],
) {
  return {
    queryKey: computed(() => getLawDataLawIdOrNumOrRevisionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .law_data(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLawDataLawIdOrNumOrRevisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.law_data>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLawDataLawIdOrNumOrRevisionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.law_data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLawDataLawIdOrNumOrRevisionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .law_data(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAttachmentLawRevisionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.attachment>[0]>,
  options?: Parameters<ReturnType<typeof client.attachment>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachment', '/attachment/{law_revision_id}', toValue(params), keyArgs] as const
}

export function getAttachmentLawRevisionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.attachment>[0]>,
  options?: Parameters<ReturnType<typeof client.attachment>['get']>[0],
) {
  return {
    queryKey: computed(() => getAttachmentLawRevisionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .attachment(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAttachmentLawRevisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.attachment>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAttachmentLawRevisionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attachment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAttachmentLawRevisionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .attachment(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getKeywordQueryKey(options: Parameters<typeof client.keyword.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keyword', '/keyword', keyArgs] as const
}

export function getKeywordQueryOptions(options: Parameters<typeof client.keyword.get>[0]) {
  return {
    queryKey: getKeywordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.keyword.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useKeyword<
  TData = Extract<Awaited<ReturnType<typeof client.keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keyword.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.keyword.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.keyword.get>>, { error: null }>['data'],
          ReturnType<typeof getKeywordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.keyword.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getKeywordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.keyword.get({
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

export function getLawFileFileTypeLawIdOrNumOrRevisionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.law_file>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.law_file>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.law_file>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'law_file',
    '/law_file/{file_type}/{law_id_or_num_or_revision_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLawFileFileTypeLawIdOrNumOrRevisionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.law_file>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.law_file>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.law_file>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getLawFileFileTypeLawIdOrNumOrRevisionIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .law_file(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLawFileFileTypeLawIdOrNumOrRevisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.law_file>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.law_file>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLawFileFileTypeLawIdOrNumOrRevisionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.law_file>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLawFileFileTypeLawIdOrNumOrRevisionIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .law_file(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
