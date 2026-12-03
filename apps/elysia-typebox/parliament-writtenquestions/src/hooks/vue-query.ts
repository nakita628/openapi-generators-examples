import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getApiDailyreportsDailyreportsQueryOptions(
  options?: Parameters<typeof client.api.dailyreports.dailyreports.get>[0],
) {
  return {
    queryKey: getApiDailyreportsDailyreportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.dailyreports.dailyreports.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDailyreportsDailyreports<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.dailyreports.dailyreports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDailyreportsDailyreportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.dailyreports.dailyreports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDailyreportsDailyreportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.dailyreports.dailyreports.get({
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

export function getApiWrittenquestionsQuestionsQueryKey(
  options?: Parameters<typeof client.api.writtenquestions.questions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/writtenquestions/questions', keyArgs] as const
}

export function getApiWrittenquestionsQuestionsQueryOptions(
  options?: Parameters<typeof client.api.writtenquestions.questions.get>[0],
) {
  return {
    queryKey: getApiWrittenquestionsQuestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.writtenquestions.questions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiWrittenquestionsQuestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.writtenquestions.questions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWrittenquestionsQuestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.writtenquestions.questions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiWrittenquestionsQuestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.writtenquestions.questions.get({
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

export function getApiWrittenquestionsQuestionsDateUinQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenquestions.questions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.writtenquestions.questions>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/writtenquestions/questions/{date}/{uin}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiWrittenquestionsQuestionsDateUinQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenquestions.questions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.writtenquestions.questions>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiWrittenquestionsQuestionsDateUinQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.writtenquestions
        .questions(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWrittenquestionsQuestionsDateUin<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenquestions.questions>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.writtenquestions.questions>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWrittenquestionsQuestionsDateUinQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.writtenquestions.questions>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiWrittenquestionsQuestionsDateUinQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.writtenquestions
          .questions(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiWrittenquestionsQuestionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenquestions.questions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.writtenquestions.questions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/writtenquestions/questions/{id}', toValue(params), keyArgs] as const
}

export function getApiWrittenquestionsQuestionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenquestions.questions>[0]>,
  options?: Parameters<ReturnType<typeof client.api.writtenquestions.questions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWrittenquestionsQuestionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.writtenquestions
        .questions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWrittenquestionsQuestionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenquestions.questions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.writtenquestions.questions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWrittenquestionsQuestionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.writtenquestions.questions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiWrittenquestionsQuestionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.writtenquestions
          .questions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiWrittenstatementsStatementsQueryKey(
  options?: Parameters<typeof client.api.writtenstatements.statements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/writtenstatements/statements', keyArgs] as const
}

export function getApiWrittenstatementsStatementsQueryOptions(
  options?: Parameters<typeof client.api.writtenstatements.statements.get>[0],
) {
  return {
    queryKey: getApiWrittenstatementsStatementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.writtenstatements.statements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiWrittenstatementsStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.writtenstatements.statements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWrittenstatementsStatementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.writtenstatements.statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiWrittenstatementsStatementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.writtenstatements.statements.get({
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

export function getApiWrittenstatementsStatementsDateUinQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenstatements.statements>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.writtenstatements.statements>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/writtenstatements/statements/{date}/{uin}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiWrittenstatementsStatementsDateUinQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenstatements.statements>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.writtenstatements.statements>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiWrittenstatementsStatementsDateUinQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.writtenstatements
        .statements(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWrittenstatementsStatementsDateUin<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenstatements.statements>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.writtenstatements.statements>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWrittenstatementsStatementsDateUinQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.writtenstatements.statements>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiWrittenstatementsStatementsDateUinQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.writtenstatements
          .statements(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiWrittenstatementsStatementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenstatements.statements>[0]>,
  options?: Parameters<ReturnType<typeof client.api.writtenstatements.statements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/writtenstatements/statements/{id}', toValue(params), keyArgs] as const
}

export function getApiWrittenstatementsStatementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenstatements.statements>[0]>,
  options?: Parameters<ReturnType<typeof client.api.writtenstatements.statements>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWrittenstatementsStatementsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.writtenstatements
        .statements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWrittenstatementsStatementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.writtenstatements.statements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.writtenstatements.statements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWrittenstatementsStatementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.writtenstatements.statements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiWrittenstatementsStatementsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.writtenstatements
          .statements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
