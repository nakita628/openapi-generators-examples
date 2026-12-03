import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAtsKey() {
  return ['ats'] as const
}

export function getAtsApplicantsQueryKey(options: Parameters<typeof client.ats.applicants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ats', '/ats/applicants', keyArgs] as const
}

export function getAtsApplicantsQueryOptions(
  options: Parameters<typeof client.ats.applicants.get>[0],
) {
  return {
    queryKey: getAtsApplicantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ats.applicants.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAtsApplicants<
  TData = Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.applicants.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ats.applicants.get>>, { error: null }>['data'],
          ReturnType<typeof getAtsApplicantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ats.applicants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAtsApplicantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ats.applicants.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ats.applicants.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ats.applicants.post>[0]
            options: Parameters<typeof client.ats.applicants.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ats.applicants>[0]>,
  options: Parameters<ReturnType<typeof client.ats.applicants>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ats', '/ats/applicants/{id}', toValue(params), keyArgs] as const
}

export function getAtsApplicantsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ats.applicants>[0]>,
  options: Parameters<ReturnType<typeof client.ats.applicants>['get']>[0],
) {
  return {
    queryKey: computed(() => getAtsApplicantsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ats
        .applicants(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ats.applicants>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ats.applicants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAtsApplicantsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ats.applicants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAtsApplicantsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ats
          .applicants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAtsJobsQueryKey(options: Parameters<typeof client.ats.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ats', '/ats/jobs', keyArgs] as const
}

export function getAtsJobsQueryOptions(options: Parameters<typeof client.ats.jobs.get>[0]) {
  return {
    queryKey: getAtsJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ats.jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAtsJobs<
  TData = Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ats.jobs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ats.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getAtsJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ats.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAtsJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ats.jobs.get({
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

export function getAtsJobsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ats.jobs>[0]>,
  options: Parameters<ReturnType<typeof client.ats.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ats', '/ats/jobs/{id}', toValue(params), keyArgs] as const
}

export function getAtsJobsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ats.jobs>[0]>,
  options: Parameters<ReturnType<typeof client.ats.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getAtsJobsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ats
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAtsJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ats.jobs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ats.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAtsJobsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ats.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAtsJobsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ats
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
