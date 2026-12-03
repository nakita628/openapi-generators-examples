import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getSurveysKey() {
  return ['Surveys'] as const
}

export function getSurveysQueryKey() {
  return ['Surveys', '/Surveys'] as const
}

export function getSurveysQueryOptions(options?: Parameters<typeof client.Surveys.get>[0]) {
  return {
    queryKey: getSurveysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Surveys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSurveys<
  TData = Extract<Awaited<ReturnType<typeof client.Surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Surveys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Surveys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Surveys.get>>, { error: null }>['data'],
          ReturnType<typeof getSurveysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Surveys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSurveysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Surveys.get({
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

export function getSurveysSurveyIdInterviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Surveys>[0]>,
  options?: Parameters<ReturnType<typeof client.Surveys>['Interviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Surveys', '/Surveys/{surveyId}/Interviews', toValue(params), keyArgs] as const
}

export function getSurveysSurveyIdInterviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Surveys>[0]>,
  options?: Parameters<ReturnType<typeof client.Surveys>['Interviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getSurveysSurveyIdInterviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Surveys(toValue(params))
        .Interviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSurveysSurveyIdInterviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Surveys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSurveysSurveyIdInterviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Surveys>['Interviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSurveysSurveyIdInterviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Surveys(toValue(params))
          .Interviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSurveysSurveyIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Surveys>[0]>,
) {
  return ['Surveys', '/Surveys/{surveyId}/Metadata', toValue(params)] as const
}

export function getSurveysSurveyIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Surveys>[0]>,
  options?: Parameters<ReturnType<typeof client.Surveys>['Metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getSurveysSurveyIdMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Surveys(toValue(params))
        .Metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSurveysSurveyIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Surveys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSurveysSurveyIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Surveys>['Metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSurveysSurveyIdMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Surveys(toValue(params))
          .Metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
