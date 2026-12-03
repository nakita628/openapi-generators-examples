import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getEarlyDayMotionKey() {
  return ['EarlyDayMotion'] as const
}

export function getEarlyDayMotionsKey() {
  return ['EarlyDayMotions'] as const
}

export function getOralquestionsKey() {
  return ['oralquestions'] as const
}

export function getOralquestiontimesKey() {
  return ['oralquestiontimes'] as const
}

export function getEarlyDayMotionIdQueryKey(params: Parameters<typeof client.EarlyDayMotion>[0]) {
  return ['EarlyDayMotion', '/EarlyDayMotion/{id}', params] as const
}

export function getEarlyDayMotionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.EarlyDayMotion>[0],
  options?: Parameters<ReturnType<typeof client.EarlyDayMotion>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEarlyDayMotionIdQueryKey>
  >({
    queryKey: getEarlyDayMotionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .EarlyDayMotion(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEarlyDayMotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.EarlyDayMotion>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEarlyDayMotionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.EarlyDayMotion>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEarlyDayMotionIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getEarlyDayMotionsListQueryKey(
  options?: Parameters<typeof client.EarlyDayMotions.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['EarlyDayMotions', '/EarlyDayMotions/list', keyArgs] as const
}

export function getEarlyDayMotionsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>['error'], null>,
>(options?: Parameters<typeof client.EarlyDayMotions.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEarlyDayMotionsListQueryKey>
  >({
    queryKey: getEarlyDayMotionsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.EarlyDayMotions.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEarlyDayMotionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEarlyDayMotionsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.EarlyDayMotions.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEarlyDayMotionsListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOralquestionsListQueryKey(
  options?: Parameters<typeof client.oralquestions.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oralquestions', '/oralquestions/list', keyArgs] as const
}

export function getOralquestionsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oralquestions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oralquestions.list.get>>['error'], null>,
>(options?: Parameters<typeof client.oralquestions.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oralquestions.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOralquestionsListQueryKey>
  >({
    queryKey: getOralquestionsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oralquestions.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOralquestionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.oralquestions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oralquestions.list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.oralquestions.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOralquestionsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oralquestions.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOralquestionsListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOralquestiontimesListQueryKey(
  options?: Parameters<typeof client.oralquestiontimes.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oralquestiontimes', '/oralquestiontimes/list', keyArgs] as const
}

export function getOralquestiontimesListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>['error'], null>,
>(options?: Parameters<typeof client.oralquestiontimes.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOralquestiontimesListQueryKey>
  >({
    queryKey: getOralquestiontimesListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oralquestiontimes.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOralquestiontimesList<
  TData = Extract<
    Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOralquestiontimesListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oralquestiontimes.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOralquestiontimesListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
