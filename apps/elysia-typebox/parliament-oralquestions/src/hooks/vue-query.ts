import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getEarlyDayMotionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.EarlyDayMotion>[0]>,
) {
  return ['EarlyDayMotion', '/EarlyDayMotion/{id}', toValue(params)] as const
}

export function getEarlyDayMotionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.EarlyDayMotion>[0]>,
  options?: Parameters<ReturnType<typeof client.EarlyDayMotion>['get']>[0],
) {
  return {
    queryKey: computed(() => getEarlyDayMotionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .EarlyDayMotion(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEarlyDayMotionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.EarlyDayMotion>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.EarlyDayMotion>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEarlyDayMotionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.EarlyDayMotion>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEarlyDayMotionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .EarlyDayMotion(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEarlyDayMotionsListQueryKey(
  options?: Parameters<typeof client.EarlyDayMotions.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['EarlyDayMotions', '/EarlyDayMotions/list', keyArgs] as const
}

export function getEarlyDayMotionsListQueryOptions(
  options?: Parameters<typeof client.EarlyDayMotions.list.get>[0],
) {
  return {
    queryKey: getEarlyDayMotionsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.EarlyDayMotions.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEarlyDayMotionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.EarlyDayMotions.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEarlyDayMotionsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.EarlyDayMotions.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEarlyDayMotionsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.EarlyDayMotions.list.get({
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

export function getOralquestionsListQueryKey(
  options?: Parameters<typeof client.oralquestions.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oralquestions', '/oralquestions/list', keyArgs] as const
}

export function getOralquestionsListQueryOptions(
  options?: Parameters<typeof client.oralquestions.list.get>[0],
) {
  return {
    queryKey: getOralquestionsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oralquestions.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOralquestionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.oralquestions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oralquestions.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.oralquestions.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.oralquestions.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOralquestionsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oralquestions.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOralquestionsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oralquestions.list.get({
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

export function getOralquestiontimesListQueryKey(
  options?: Parameters<typeof client.oralquestiontimes.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oralquestiontimes', '/oralquestiontimes/list', keyArgs] as const
}

export function getOralquestiontimesListQueryOptions(
  options?: Parameters<typeof client.oralquestiontimes.list.get>[0],
) {
  return {
    queryKey: getOralquestiontimesListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oralquestiontimes.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOralquestiontimesList<
  TData = Extract<
    Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.oralquestiontimes.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOralquestiontimesListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.oralquestiontimes.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOralquestiontimesListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oralquestiontimes.list.get({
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
