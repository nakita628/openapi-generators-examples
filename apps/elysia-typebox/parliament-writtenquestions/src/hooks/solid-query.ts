import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiDailyreportsDailyreportsQueryKey(
  options?: Parameters<typeof client.api.dailyreports.dailyreports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/dailyreports/dailyreports', keyArgs] as const
}

export function getApiDailyreportsDailyreportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.dailyreports.dailyreports.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDailyreportsDailyreportsQueryKey>
  >({
    queryKey: getApiDailyreportsDailyreportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.dailyreports.dailyreports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiDailyreportsDailyreports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiDailyreportsDailyreportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.dailyreports.dailyreports.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDailyreportsDailyreportsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiWrittenquestionsQuestionsQueryKey(
  options?: Parameters<typeof client.api.writtenquestions.questions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/writtenquestions/questions', keyArgs] as const
}

export function getApiWrittenquestionsQuestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.writtenquestions.questions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWrittenquestionsQuestionsQueryKey>
  >({
    queryKey: getApiWrittenquestionsQuestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.writtenquestions.questions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiWrittenquestionsQuestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWrittenquestionsQuestionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.writtenquestions.questions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWrittenquestionsQuestionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiWrittenquestionsQuestionsDateUinQueryKey(
  params: Parameters<typeof client.api.writtenquestions.questions>[0],
  params2: Parameters<ReturnType<typeof client.api.writtenquestions.questions>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/writtenquestions/questions/{date}/{uin}', params, params2, keyArgs] as const
}

export function getApiWrittenquestionsQuestionsDateUinQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.writtenquestions.questions>[0],
  params2: Parameters<ReturnType<typeof client.api.writtenquestions.questions>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWrittenquestionsQuestionsDateUinQueryKey>
  >({
    queryKey: getApiWrittenquestionsQuestionsDateUinQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.writtenquestions
        .questions(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWrittenquestionsQuestionsDateUin<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.writtenquestions.questions>[0],
  params2: () => Parameters<ReturnType<typeof client.api.writtenquestions.questions>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWrittenquestionsQuestionsDateUinQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWrittenquestionsQuestionsDateUinQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiWrittenquestionsQuestionsIdQueryKey(
  params: Parameters<typeof client.api.writtenquestions.questions>[0],
  options?: Parameters<ReturnType<typeof client.api.writtenquestions.questions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/writtenquestions/questions/{id}', params, keyArgs] as const
}

export function getApiWrittenquestionsQuestionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.writtenquestions.questions>[0],
  options?: Parameters<ReturnType<typeof client.api.writtenquestions.questions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWrittenquestionsQuestionsIdQueryKey>
  >({
    queryKey: getApiWrittenquestionsQuestionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.writtenquestions
        .questions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWrittenquestionsQuestionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.writtenquestions.questions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWrittenquestionsQuestionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.writtenquestions.questions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWrittenquestionsQuestionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiWrittenstatementsStatementsQueryKey(
  options?: Parameters<typeof client.api.writtenstatements.statements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/writtenstatements/statements', keyArgs] as const
}

export function getApiWrittenstatementsStatementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.writtenstatements.statements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWrittenstatementsStatementsQueryKey>
  >({
    queryKey: getApiWrittenstatementsStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.writtenstatements.statements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiWrittenstatementsStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWrittenstatementsStatementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.writtenstatements.statements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWrittenstatementsStatementsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiWrittenstatementsStatementsDateUinQueryKey(
  params: Parameters<typeof client.api.writtenstatements.statements>[0],
  params2: Parameters<ReturnType<typeof client.api.writtenstatements.statements>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/writtenstatements/statements/{date}/{uin}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiWrittenstatementsStatementsDateUinQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.writtenstatements.statements>[0],
  params2: Parameters<ReturnType<typeof client.api.writtenstatements.statements>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWrittenstatementsStatementsDateUinQueryKey>
  >({
    queryKey: getApiWrittenstatementsStatementsDateUinQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.writtenstatements
        .statements(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWrittenstatementsStatementsDateUin<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.writtenstatements.statements>[0],
  params2: () => Parameters<ReturnType<typeof client.api.writtenstatements.statements>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWrittenstatementsStatementsDateUinQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWrittenstatementsStatementsDateUinQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiWrittenstatementsStatementsIdQueryKey(
  params: Parameters<typeof client.api.writtenstatements.statements>[0],
  options?: Parameters<ReturnType<typeof client.api.writtenstatements.statements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/writtenstatements/statements/{id}', params, keyArgs] as const
}

export function getApiWrittenstatementsStatementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.writtenstatements.statements>[0],
  options?: Parameters<ReturnType<typeof client.api.writtenstatements.statements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWrittenstatementsStatementsIdQueryKey>
  >({
    queryKey: getApiWrittenstatementsStatementsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.writtenstatements
        .statements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWrittenstatementsStatementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.writtenstatements.statements>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWrittenstatementsStatementsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.writtenstatements.statements>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWrittenstatementsStatementsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
