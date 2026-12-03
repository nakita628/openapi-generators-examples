import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAtsKey() {
  return ['ats'] as const
}

export function getAtsApplicantsQueryKey(options: Parameters<typeof client.ats.applicants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ats', '/ats/applicants', keyArgs] as const
}

export function getAtsApplicantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.applicants.get>>['error'], null>,
>(options: Parameters<typeof client.ats.applicants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAtsApplicantsQueryKey>
  >({
    queryKey: getAtsApplicantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ats.applicants.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAtsApplicants<
  TData = Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.applicants.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtsApplicantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ats.applicants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAtsApplicantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAtsApplicants<
  TData = Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.applicants.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtsApplicantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ats.applicants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAtsApplicantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAtsApplicantsMutationKey() {
  return ['ats', '/ats/applicants', 'POST'] as const
}

export function getPostAtsApplicantsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ats.applicants.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ats.applicants.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ats.applicants.post>[0]
      options: Parameters<typeof client.ats.applicants.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAtsApplicantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ats.applicants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAtsApplicants<
  TError = Exclude<Awaited<ReturnType<typeof client.ats.applicants.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ats.applicants.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ats.applicants.post>[0]
          options: Parameters<typeof client.ats.applicants.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAtsApplicantsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAtsApplicantsIdQueryKey(
  params: Parameters<typeof client.ats.applicants>[0],
  options: Parameters<ReturnType<typeof client.ats.applicants>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ats', '/ats/applicants/{id}', params, keyArgs] as const
}

export function getAtsApplicantsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ats.applicants>[0],
  options: Parameters<ReturnType<typeof client.ats.applicants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAtsApplicantsIdQueryKey>
  >({
    queryKey: getAtsApplicantsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ats
        .applicants(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAtsApplicantsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ats.applicants>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAtsApplicantsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ats.applicants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAtsApplicantsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAtsApplicantsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ats.applicants>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAtsApplicantsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ats.applicants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAtsApplicantsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAtsJobsQueryKey(options: Parameters<typeof client.ats.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ats', '/ats/jobs', keyArgs] as const
}

export function getAtsJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.jobs.get>>['error'], null>,
>(options: Parameters<typeof client.ats.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAtsJobsQueryKey>
  >({
    queryKey: getAtsJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ats.jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAtsJobs<
  TData = Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.jobs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtsJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ats.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAtsJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAtsJobs<
  TData = Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.jobs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtsJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ats.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAtsJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAtsJobsIdQueryKey(
  params: Parameters<typeof client.ats.jobs>[0],
  options: Parameters<ReturnType<typeof client.ats.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ats', '/ats/jobs/{id}', params, keyArgs] as const
}

export function getAtsJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ats.jobs>[0],
  options: Parameters<ReturnType<typeof client.ats.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAtsJobsIdQueryKey>
  >({
    queryKey: getAtsJobsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ats
        .jobs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAtsJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ats.jobs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAtsJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ats.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAtsJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAtsJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ats.jobs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAtsJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ats.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAtsJobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
