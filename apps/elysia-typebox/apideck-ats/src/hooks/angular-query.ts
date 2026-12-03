import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectAtsApplicants<
  TData = Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.applicants.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtsApplicantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ats.applicants.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAtsApplicantsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostAtsApplicants<
  TError = Exclude<Awaited<ReturnType<typeof client.ats.applicants.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAtsApplicantsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectAtsApplicantsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.ats.applicants>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAtsApplicantsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectAtsJobs<
  TData = Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.jobs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAtsJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ats.jobs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAtsJobsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectAtsJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.ats.jobs>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAtsJobsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}
