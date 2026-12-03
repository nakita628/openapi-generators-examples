import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getLawsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.laws.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.laws.get>>['error'], null>,
>(options?: Parameters<typeof client.laws.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.laws.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLawsQueryKey>
  >({
    queryKey: getLawsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.laws.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLaws<
  TData = Extract<Awaited<ReturnType<typeof client.laws.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.laws.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.laws.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLawsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.laws.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLawsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLawRevisionsLawIdOrNumQueryKey(
  params: Parameters<typeof client.law_revisions>[0],
  options?: Parameters<ReturnType<typeof client.law_revisions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['law_revisions', '/law_revisions/{law_id_or_num}', params, keyArgs] as const
}

export function getLawRevisionsLawIdOrNumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.law_revisions>[0],
  options?: Parameters<ReturnType<typeof client.law_revisions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLawRevisionsLawIdOrNumQueryKey>
  >({
    queryKey: getLawRevisionsLawIdOrNumQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .law_revisions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLawRevisionsLawIdOrNum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.law_revisions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.law_revisions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLawRevisionsLawIdOrNumQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.law_revisions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLawRevisionsLawIdOrNumQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLawDataLawIdOrNumOrRevisionIdQueryKey(
  params: Parameters<typeof client.law_data>[0],
  options?: Parameters<ReturnType<typeof client.law_data>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['law_data', '/law_data/{law_id_or_num_or_revision_id}', params, keyArgs] as const
}

export function getLawDataLawIdOrNumOrRevisionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.law_data>[0],
  options?: Parameters<ReturnType<typeof client.law_data>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLawDataLawIdOrNumOrRevisionIdQueryKey>
  >({
    queryKey: getLawDataLawIdOrNumOrRevisionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .law_data(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLawDataLawIdOrNumOrRevisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.law_data>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.law_data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLawDataLawIdOrNumOrRevisionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.law_data>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLawDataLawIdOrNumOrRevisionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getAttachmentLawRevisionIdQueryKey(
  params: Parameters<typeof client.attachment>[0],
  options?: Parameters<ReturnType<typeof client.attachment>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachment', '/attachment/{law_revision_id}', params, keyArgs] as const
}

export function getAttachmentLawRevisionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.attachment>[0],
  options?: Parameters<ReturnType<typeof client.attachment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAttachmentLawRevisionIdQueryKey>
  >({
    queryKey: getAttachmentLawRevisionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .attachment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAttachmentLawRevisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.attachment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.attachment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAttachmentLawRevisionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.attachment>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAttachmentLawRevisionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getKeywordQueryKey(options: Parameters<typeof client.keyword.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keyword', '/keyword', keyArgs] as const
}

export function getKeywordQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keyword.get>>['error'], null>,
>(options: Parameters<typeof client.keyword.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keyword.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeywordQueryKey>
  >({
    queryKey: getKeywordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keyword.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKeyword<
  TData = Extract<Awaited<ReturnType<typeof client.keyword.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keyword.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.keyword.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKeywordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.keyword.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getKeywordQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLawFileFileTypeLawIdOrNumOrRevisionIdQueryKey(
  params: Parameters<typeof client.law_file>[0],
  params2: Parameters<ReturnType<typeof client.law_file>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.law_file>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'law_file',
    '/law_file/{file_type}/{law_id_or_num_or_revision_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getLawFileFileTypeLawIdOrNumOrRevisionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.law_file>[0],
  params2: Parameters<ReturnType<typeof client.law_file>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.law_file>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLawFileFileTypeLawIdOrNumOrRevisionIdQueryKey>
  >({
    queryKey: getLawFileFileTypeLawIdOrNumOrRevisionIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .law_file(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLawFileFileTypeLawIdOrNumOrRevisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.law_file>[0],
  params2: () => Parameters<ReturnType<typeof client.law_file>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.law_file>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLawFileFileTypeLawIdOrNumOrRevisionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.law_file>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLawFileFileTypeLawIdOrNumOrRevisionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
