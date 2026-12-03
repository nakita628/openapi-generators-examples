import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getSurveysKey() {
  return ['Surveys'] as const
}

export function getSurveysQueryKey() {
  return ['Surveys', '/Surveys'] as const
}

export function getSurveysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Surveys.get>>['error'], null>,
>(options?: Parameters<typeof client.Surveys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Surveys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSurveysQueryKey>
  >({
    queryKey: getSurveysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Surveys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSurveys<
  TData = Extract<Awaited<ReturnType<typeof client.Surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Surveys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Surveys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Surveys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSurveysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSurveys<
  TData = Extract<Awaited<ReturnType<typeof client.Surveys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Surveys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Surveys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Surveys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSurveysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSurveysSurveyIdInterviewsQueryKey(
  params: Parameters<typeof client.Surveys>[0],
  options?: Parameters<ReturnType<typeof client.Surveys>['Interviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Surveys', '/Surveys/{surveyId}/Interviews', params, keyArgs] as const
}

export function getSurveysSurveyIdInterviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Surveys>[0],
  options?: Parameters<ReturnType<typeof client.Surveys>['Interviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSurveysSurveyIdInterviewsQueryKey>
  >({
    queryKey: getSurveysSurveyIdInterviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Surveys(params)
        .Interviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.Surveys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysSurveyIdInterviewsQueryKey>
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
      ...getSurveysSurveyIdInterviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSurveysSurveyIdInterviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Surveys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Surveys>['Interviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysSurveyIdInterviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Surveys>['Interviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSurveysSurveyIdInterviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSurveysSurveyIdMetadataQueryKey(params: Parameters<typeof client.Surveys>[0]) {
  return ['Surveys', '/Surveys/{surveyId}/Metadata', params] as const
}

export function getSurveysSurveyIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Surveys>[0],
  options?: Parameters<ReturnType<typeof client.Surveys>['Metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSurveysSurveyIdMetadataQueryKey>
  >({
    queryKey: getSurveysSurveyIdMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Surveys(params)
        .Metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.Surveys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysSurveyIdMetadataQueryKey>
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
      ...getSurveysSurveyIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSurveysSurveyIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Surveys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Surveys>['Metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysSurveyIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Surveys>['Metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSurveysSurveyIdMetadataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
