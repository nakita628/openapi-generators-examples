import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getIndustriesKey() {
  return ['Industries'] as const
}

export function getJobTypesKey() {
  return ['jobTypes'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getMajorProjectsKey() {
  return ['majorProjects'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getIndustriesQueryKey() {
  return ['Industries', '/Industries'] as const
}

export function getIndustriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Industries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Industries.get>>['error'], null>,
>(options?: Parameters<typeof client.Industries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Industries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndustriesQueryKey>
  >({
    queryKey: getIndustriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Industries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndustries<
  TData = Extract<Awaited<ReturnType<typeof client.Industries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Industries.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Industries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndustriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Industries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndustriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getJobTypesQueryKey() {
  return ['jobTypes', '/jobTypes'] as const
}

export function getJobTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.jobTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobTypesQueryKey>
  >({
    queryKey: getJobTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createJobTypes<
  TData = Extract<Awaited<ReturnType<typeof client.jobTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jobTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJobTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJobTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostJobsMutationKey() {
  return ['jobs', '/jobs', 'POST'] as const
}

export function getPostJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobs.post>[0]
      options?: Parameters<typeof client.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.jobs.post>[0]
            options?: Parameters<typeof client.jobs.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMajorProjectsQueryKey() {
  return ['majorProjects', '/majorProjects'] as const
}

export function getMajorProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.majorProjects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.majorProjects.get>>['error'], null>,
>(options?: Parameters<typeof client.majorProjects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.majorProjects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMajorProjectsQueryKey>
  >({
    queryKey: getMajorProjectsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.majorProjects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMajorProjects<
  TData = Extract<Awaited<ReturnType<typeof client.majorProjects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.majorProjects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.majorProjects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMajorProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.majorProjects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMajorProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRegionsQueryKey() {
  return ['regions', '/regions'] as const
}

export function getRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegionsQueryKey>
  >({
    queryKey: getRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRegionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
