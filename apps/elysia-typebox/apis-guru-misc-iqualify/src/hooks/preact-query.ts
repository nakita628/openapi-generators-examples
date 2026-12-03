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

export function getCourseMappingsKey() {
  return ['course-mappings'] as const
}

export function getCoursesKey() {
  return ['courses'] as const
}

export function getOfferingsKey() {
  return ['offerings'] as const
}

export function getOrgKey() {
  return ['org'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCourseMappingsQueryKey() {
  return ['course-mappings', '/course-mappings'] as const
}

export function getCourseMappingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['course-mappings']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['course-mappings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCourseMappingsQueryKey>
  >({
    queryKey: getCourseMappingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['course-mappings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCourseMappings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['course-mappings']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCourseMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['course-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCourseMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCourseMappings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['course-mappings']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCourseMappingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['course-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCourseMappingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCourseMappingsExternalcourseExternalCourseIdQueryKey(
  params: Parameters<(typeof client)['course-mappings']['externalcourse']>[0],
) {
  return ['course-mappings', '/course-mappings/externalcourse/{externalCourseId}', params] as const
}

export function getCourseMappingsExternalcourseExternalCourseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']['externalcourse']>[0],
  options?: Parameters<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCourseMappingsExternalcourseExternalCourseIdQueryKey>
  >({
    queryKey: getCourseMappingsExternalcourseExternalCourseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['course-mappings']
        .externalcourse(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCourseMappingsExternalcourseExternalCourseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']['externalcourse']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCourseMappingsExternalcourseExternalCourseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCourseMappingsExternalcourseExternalCourseIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCourseMappingsExternalcourseExternalCourseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']['externalcourse']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCourseMappingsExternalcourseExternalCourseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCourseMappingsExternalcourseExternalCourseIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCourseMappingsOfferingIdQueryKey(
  params: Parameters<(typeof client)['course-mappings']>[0],
) {
  return ['course-mappings', '/course-mappings/{offeringId}', params] as const
}

export function getCourseMappingsOfferingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  options?: Parameters<ReturnType<(typeof client)['course-mappings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCourseMappingsOfferingIdQueryKey>
  >({
    queryKey: getCourseMappingsOfferingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['course-mappings'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCourseMappingsOfferingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCourseMappingsOfferingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['course-mappings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCourseMappingsOfferingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCourseMappingsOfferingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCourseMappingsOfferingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['course-mappings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCourseMappingsOfferingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCourseMappingsOfferingIdExternalCourseIdMutationKey() {
  return ['course-mappings', '/course-mappings/{offeringId}/{externalCourseId}', 'PUT'] as const
}

export function getPutCourseMappingsOfferingIdExternalCourseIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  params2: Parameters<ReturnType<(typeof client)['course-mappings']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCourseMappingsOfferingIdExternalCourseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['course-mappings'](params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCourseMappingsOfferingIdExternalCourseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  params2: Parameters<ReturnType<(typeof client)['course-mappings']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCourseMappingsOfferingIdExternalCourseIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCourseMappingsOfferingIdExternalCourseIdMutationKey() {
  return ['course-mappings', '/course-mappings/{offeringId}/{externalCourseId}', 'DELETE'] as const
}

export function getDeleteCourseMappingsOfferingIdExternalCourseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  params2: Parameters<ReturnType<(typeof client)['course-mappings']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCourseMappingsOfferingIdExternalCourseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['course-mappings'](params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCourseMappingsOfferingIdExternalCourseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['course-mappings']>[0],
  params2: Parameters<ReturnType<(typeof client)['course-mappings']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCourseMappingsOfferingIdExternalCourseIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCoursesQueryKey() {
  return ['courses', '/courses'] as const
}

export function getCoursesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.courses.get>>['error'], null>,
>(options?: Parameters<typeof client.courses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCoursesQueryKey>
  >({
    queryKey: getCoursesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.courses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCourses<
  TData = Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.courses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCoursesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.courses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCoursesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCourses<
  TData = Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.courses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCoursesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.courses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCoursesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCoursesContentIdQueryKey(params: Parameters<typeof client.courses>[0]) {
  return ['courses', '/courses/{contentId}', params] as const
}

export function getCoursesContentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.courses>[0],
  options?: Parameters<ReturnType<typeof client.courses>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCoursesContentIdQueryKey>
  >({
    queryKey: getCoursesContentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .courses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCoursesContentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoursesContentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCoursesContentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCoursesContentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoursesContentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCoursesContentIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCoursesContentIdActivationsQueryKey(
  params: Parameters<typeof client.courses>[0],
) {
  return ['courses', '/courses/{contentId}/activations', params] as const
}

export function getCoursesContentIdActivationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: Parameters<ReturnType<typeof client.courses>['activations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCoursesContentIdActivationsQueryKey>
  >({
    queryKey: getCoursesContentIdActivationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .courses(params)
        .activations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCoursesContentIdActivations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoursesContentIdActivationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courses>['activations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCoursesContentIdActivationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCoursesContentIdActivations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoursesContentIdActivationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courses>['activations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCoursesContentIdActivationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCoursesContentIdMetadataCategoryMutationKey() {
  return ['courses', '/courses/{contentId}/metadata/category', 'PUT'] as const
}

export function getPutCoursesContentIdMetadataCategoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['category']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['category']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[0]
      options?: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCoursesContentIdMetadataCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.courses(params).metadata.category.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCoursesContentIdMetadataCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['category']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['category']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[0]
          options?: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCoursesContentIdMetadataCategoryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCoursesContentIdMetadataLevelMutationKey() {
  return ['courses', '/courses/{contentId}/metadata/level', 'PUT'] as const
}

export function getPutCoursesContentIdMetadataLevelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['level']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['level']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[0]
      options?: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCoursesContentIdMetadataLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.courses(params).metadata.level.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCoursesContentIdMetadataLevel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['level']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['level']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[0]
          options?: Parameters<ReturnType<typeof client.courses>['metadata']['level']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCoursesContentIdMetadataLevelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCoursesContentIdMetadataTagsMutationKey() {
  return ['courses', '/courses/{contentId}/metadata/tags', 'PUT'] as const
}

export function getPutCoursesContentIdMetadataTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['tags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCoursesContentIdMetadataTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.courses(params).metadata.tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCoursesContentIdMetadataTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['tags']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[0]
          options?: Parameters<ReturnType<typeof client.courses>['metadata']['tags']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCoursesContentIdMetadataTagsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCoursesContentIdMetadataTopicMutationKey() {
  return ['courses', '/courses/{contentId}/metadata/topic', 'PUT'] as const
}

export function getPutCoursesContentIdMetadataTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['topic']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['topic']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[0]
      options?: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCoursesContentIdMetadataTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.courses(params).metadata.topic.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCoursesContentIdMetadataTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['topic']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['topic']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[0]
          options?: Parameters<ReturnType<typeof client.courses>['metadata']['topic']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCoursesContentIdMetadataTopicMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCoursesContentIdPermissionsQueryKey(
  params: Parameters<typeof client.courses>[0],
) {
  return ['courses', '/courses/{contentId}/permissions', params] as const
}

export function getCoursesContentIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: Parameters<ReturnType<typeof client.courses>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCoursesContentIdPermissionsQueryKey>
  >({
    queryKey: getCoursesContentIdPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .courses(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCoursesContentIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoursesContentIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courses>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCoursesContentIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCoursesContentIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoursesContentIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courses>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCoursesContentIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCoursesRootContentIdPermissionsUserEmailMutationKey() {
  return ['courses', '/courses/{rootContentId}/permissions/{userEmail}', 'POST'] as const
}

export function getPostCoursesRootContentIdPermissionsUserEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.courses>[0],
  params2: Parameters<ReturnType<typeof client.courses>['permissions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCoursesRootContentIdPermissionsUserEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.courses(params).permissions(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCoursesRootContentIdPermissionsUserEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.courses>[0],
  params2: Parameters<ReturnType<typeof client.courses>['permissions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.courses>['permissions']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCoursesRootContentIdPermissionsUserEmailMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsQueryKey() {
  return ['offerings', '/offerings'] as const
}

export function getOfferingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.get>>['error'], null>,
>(options?: Parameters<typeof client.offerings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsQueryKey>
  >({
    queryKey: getOfferingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offerings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOfferings<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOfferingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOfferings<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOfferingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOfferingsMutationKey() {
  return ['offerings', '/offerings', 'POST'] as const
}

export function getPostOfferingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.offerings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.offerings.post>[0]
      options?: Parameters<typeof client.offerings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfferingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfferings<
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.offerings.post>[0]
          options?: Parameters<typeof client.offerings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfferingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsCurrentQueryKey() {
  return ['offerings', '/offerings/current'] as const
}

export function getOfferingsCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offerings.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.current.get>>['error'], null>,
>(options?: Parameters<typeof client.offerings.current.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offerings.current.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsCurrentQueryKey>
  >({
    queryKey: getOfferingsCurrentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offerings.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.offerings.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.current.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOfferingsCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOfferingsCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.offerings.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.current.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOfferingsCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOfferingsFutureQueryKey() {
  return ['offerings', '/offerings/future'] as const
}

export function getOfferingsFutureQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.future.get>>['error'], null>,
>(options?: Parameters<typeof client.offerings.future.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsFutureQueryKey>
  >({
    queryKey: getOfferingsFutureQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offerings.future.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsFuture<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.future.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsFutureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.future.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOfferingsFutureQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOfferingsFuture<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.future.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsFutureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.future.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOfferingsFutureQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOfferingsInfoTextPatternQueryKey(
  params: Parameters<typeof client.offerings.info>[0],
) {
  return ['offerings', '/offerings/info/{textPattern}', params] as const
}

export function getOfferingsInfoTextPatternQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings.info>[0],
  options?: Parameters<ReturnType<typeof client.offerings.info>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsInfoTextPatternQueryKey>
  >({
    queryKey: getOfferingsInfoTextPatternQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offerings
        .info(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsInfoTextPattern<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings.info>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsInfoTextPatternQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings.info>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsInfoTextPatternQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsInfoTextPattern<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings.info>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsInfoTextPatternQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings.info>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsInfoTextPatternQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsPastQueryKey() {
  return ['offerings', '/offerings/past'] as const
}

export function getOfferingsPastQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.past.get>>['error'], null>,
>(options?: Parameters<typeof client.offerings.past.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsPastQueryKey>
  >({
    queryKey: getOfferingsPastQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offerings.past.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsPast<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOfferingsPastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOfferingsPast<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsPastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOfferingsPastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOfferingsSummaryQueryKey(
  options?: Parameters<typeof client.offerings.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offerings', '/offerings/summary', keyArgs] as const
}

export function getOfferingsSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.offerings.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.offerings.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offerings.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsSummaryQueryKey>
  >({
    queryKey: getOfferingsSummaryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offerings.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.offerings.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOfferingsSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOfferingsSummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.offerings.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offerings.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOfferingsSummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOfferingsOfferingIdQueryKey(params: Parameters<typeof client.offerings>[0]) {
  return ['offerings', '/offerings/{offeringId}', params] as const
}

export function getOfferingsOfferingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdQueryKey>
  >({
    queryKey: getOfferingsOfferingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchOfferingsOfferingIdMutationKey() {
  return ['offerings', '/offerings/{offeringId}', 'PATCH'] as const
}

export function getPatchOfferingsOfferingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.offerings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.offerings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOfferingsOfferingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOfferingsOfferingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.offerings>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.offerings>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOfferingsOfferingIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdActivitiesOpenresponseQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/activities/openresponse', params] as const
}

export function getOfferingsOfferingIdActivitiesOpenresponseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdActivitiesOpenresponseQueryKey>
  >({
    queryKey: getOfferingsOfferingIdActivitiesOpenresponseQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .activities.openresponse.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdActivitiesOpenresponse<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdActivitiesOpenresponseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['activities']['openresponse']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdActivitiesOpenresponseQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdActivitiesOpenresponse<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdActivitiesOpenresponseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['activities']['openresponse']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdActivitiesOpenresponseQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/activities/responses', params] as const
}

export function getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.activities.responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsActivitiesResponses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsActivitiesResponses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/channels/{channelId}/comments',
    params,
    params2,
  ] as const
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['channels']
          >['comments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.channels(params2)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsChannelsChannelIdComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['channels']
              >['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsChannelsChannelIdComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['channels']
              >['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/channels/{channelId}/posts',
    params,
    params2,
  ] as const
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.channels(params2)
        .posts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsChannelsChannelIdPosts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['channels']
              >['posts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsChannelsChannelIdPosts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['channels']
              >['posts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/channels/{channelId}/replies',
    params,
    params2,
  ] as const
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.channels(params2)
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsChannelsChannelIdReplies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['channels']
              >['replies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsChannelsChannelIdReplies<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['channels']
              >['replies']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsLearnersProgressQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/learners-progress', params] as const
}

export function getOfferingsOfferingIdAnalyticsLearnersProgressQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsLearnersProgressQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsLearnersProgressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics['learners-progress'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsLearnersProgress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsLearnersProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsLearnersProgressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsLearnersProgress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsLearnersProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsLearnersProgressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/marks/assignments', params] as const
}

export function getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.marks.assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsMarksAssignments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsMarksAssignments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsMarksQuizzesQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/marks/quizzes', params] as const
}

export function getOfferingsOfferingIdAnalyticsMarksQuizzesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsMarksQuizzesQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsMarksQuizzesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.marks.quizzes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsMarksQuizzes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsMarksQuizzesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsMarksQuizzesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsMarksQuizzes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsMarksQuizzesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsMarksQuizzesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsPulsesQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/pulses', params] as const
}

export function getOfferingsOfferingIdAnalyticsPulsesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsPulsesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.pulses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsPulses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsPulsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsPulses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsPulsesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsPulsesResponsesQueryKey(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/pulses/responses',
    params,
    keyArgs,
  ] as const
}

export function getOfferingsOfferingIdAnalyticsPulsesResponsesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesResponsesQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsPulsesResponsesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.pulses.responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsPulsesResponses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsPulsesResponsesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsPulsesResponses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsPulsesResponsesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/pulses/{pulseId}/responses',
    params,
    params2,
  ] as const
}

export function getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.pulses(params2)
        .responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsPulsesPulseIdResponses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['pulses']
              >['responses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsPulsesPulseIdResponses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['pulses']
              >['responses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsSocialNotesQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/social-notes', params] as const
}

export function getOfferingsOfferingIdAnalyticsSocialNotesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsSocialNotesQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsSocialNotesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics['social-notes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsSocialNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsSocialNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsSocialNotesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsSocialNotes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsSocialNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsSocialNotesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/submissions/assignments', params] as const
}

export function getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.submissions.assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsSubmissionsAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsSubmissionsAssignments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<
    ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
  >[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/submissions/open-response/{assessmentId}',
    params,
    params2,
  ] as const
}

export function getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<
    ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.submissions['open-response'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<
    ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<
    ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
  >[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/submissions/{userEmail}/assignments/{assessmentId}',
    params,
    params2,
    params3,
  ] as const
}

export function getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.offerings>['analytics']['submissions']
            >['assignments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryKey
    >
  >({
    queryKey: getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics.submissions(params2)
        .assignments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.offerings>['analytics']['submissions']
                >['assignments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.offerings>['analytics']['submissions']
                >['assignments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsUnitReactionsQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/analytics/unit-reactions', params] as const
}

export function getOfferingsOfferingIdAnalyticsUnitReactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAnalyticsUnitReactionsQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAnalyticsUnitReactionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .analytics['unit-reactions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAnalyticsUnitReactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsUnitReactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAnalyticsUnitReactionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAnalyticsUnitReactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAnalyticsUnitReactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAnalyticsUnitReactionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAssessmentsQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/assessments', params] as const
}

export function getOfferingsOfferingIdAssessmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['assessments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdAssessmentsQueryKey>
  >({
    queryKey: getOfferingsOfferingIdAssessmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .assessments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdAssessments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAssessmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['assessments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdAssessmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdAssessments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdAssessmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['assessments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdAssessmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchOfferingsOfferingIdAssessmentsAssessmentIdMutationKey() {
  return ['offerings', '/offerings/{offeringId}/assessments/{assessmentId}', 'PATCH'] as const
}

export function getPatchOfferingsOfferingIdAssessmentsAssessmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['assessments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOfferingsOfferingIdAssessmentsAssessmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .assessments(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOfferingsOfferingIdAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['assessments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['assessments']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOfferingsOfferingIdAssessmentsAssessmentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdMutationKey() {
  return [
    'offerings',
    '/offerings/{offeringId}/assessments/{assessmentId}/documents/{documentId}',
    'DELETE',
  ] as const
}

export function getDeleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['assessments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .assessments(params2)
        .documents(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['assessments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailMutationKey() {
  return [
    'offerings',
    '/offerings/{offeringId}/assessments/{assessmentId}/{userEmail}',
    'PATCH',
  ] as const
}

export function getPatchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['assessments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .assessments(params2)(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOfferingsOfferingIdAssessmentsAssessmentIdUserEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['assessments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['assessments']>>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchOfferingsOfferingIdAssessmentsAssessmentIdUserEmailMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdBadgesQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/badges', params] as const
}

export function getOfferingsOfferingIdBadgesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['badges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdBadgesQueryKey>
  >({
    queryKey: getOfferingsOfferingIdBadgesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .badges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdBadges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['badges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdBadgesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdBadges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['badges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdBadgesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdChannelsQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/channels', params] as const
}

export function getOfferingsOfferingIdChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['channels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdChannelsQueryKey>
  >({
    queryKey: getOfferingsOfferingIdChannelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdChannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdChannels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['channels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdChannelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOfferingsOfferingIdChannelsMutationKey() {
  return ['offerings', '/offerings/{offeringId}/channels', 'POST'] as const
}

export function getPostOfferingsOfferingIdChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfferingsOfferingIdChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfferingsOfferingIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.offerings>['channels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfferingsOfferingIdChannelsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOfferingsOfferingIdChannelsChannelIdMutationKey() {
  return ['offerings', '/offerings/{offeringId}/channels/{channelId}', 'PATCH'] as const
}

export function getPatchOfferingsOfferingIdChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOfferingsOfferingIdChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).channels(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOfferingsOfferingIdChannelsChannelId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOfferingsOfferingIdChannelsChannelIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdChannelsChannelIdLearnersQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/channels/{channelId}/learners',
    params,
    params2,
  ] as const
}

export function getOfferingsOfferingIdChannelsChannelIdLearnersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdChannelsChannelIdLearnersQueryKey>
  >({
    queryKey: getOfferingsOfferingIdChannelsChannelIdLearnersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .channels(params2)
        .learners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdChannelsChannelIdLearners<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdChannelsChannelIdLearnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdChannelsChannelIdLearnersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdChannelsChannelIdLearners<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdChannelsChannelIdLearnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdChannelsChannelIdLearnersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOfferingsOfferingIdChannelsChannelIdLearnersMutationKey() {
  return ['offerings', '/offerings/{offeringId}/channels/{channelId}/learners', 'POST'] as const
}

export function getPostOfferingsOfferingIdChannelsChannelIdLearnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfferingsOfferingIdChannelsChannelIdLearnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .channels(params2)
        .learners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfferingsOfferingIdChannelsChannelIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfferingsOfferingIdChannelsChannelIdLearnersMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOfferingsOfferingIdChannelsChannelIdLearnersMutationKey() {
  return ['offerings', '/offerings/{offeringId}/channels/{channelId}/learners', 'DELETE'] as const
}

export function getDeleteOfferingsOfferingIdChannelsChannelIdLearnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOfferingsOfferingIdChannelsChannelIdLearnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .channels(params2)
        .learners.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOfferingsOfferingIdChannelsChannelIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['channels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOfferingsOfferingIdChannelsChannelIdLearnersMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdGroupsQueryKey(
  params: Parameters<typeof client.offerings>[0],
) {
  return ['offerings', '/offerings/{offeringId}/groups', params] as const
}

export function getOfferingsOfferingIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdGroupsQueryKey>
  >({
    queryKey: getOfferingsOfferingIdGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOfferingsOfferingIdGroupsMutationKey() {
  return ['offerings', '/offerings/{offeringId}/groups', 'POST'] as const
}

export function getPostOfferingsOfferingIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfferingsOfferingIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfferingsOfferingIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.offerings>['groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfferingsOfferingIdGroupsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdGroupsGroupIdLearnersQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/groups/{groupId}/learners',
    params,
    params2,
  ] as const
}

export function getOfferingsOfferingIdGroupsGroupIdLearnersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdGroupsGroupIdLearnersQueryKey>
  >({
    queryKey: getOfferingsOfferingIdGroupsGroupIdLearnersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .groups(params2)
        .learners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdGroupsGroupIdLearners<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdGroupsGroupIdLearnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdGroupsGroupIdLearnersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdGroupsGroupIdLearners<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdGroupsGroupIdLearnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdGroupsGroupIdLearnersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOfferingsOfferingIdGroupsGroupIdLearnersMutationKey() {
  return ['offerings', '/offerings/{offeringId}/groups/{groupId}/learners', 'POST'] as const
}

export function getPostOfferingsOfferingIdGroupsGroupIdLearnersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfferingsOfferingIdGroupsGroupIdLearnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .groups(params2)
        .learners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfferingsOfferingIdGroupsGroupIdLearners<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfferingsOfferingIdGroupsGroupIdLearnersMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailMutationKey() {
  return [
    'offerings',
    '/offerings/{offeringId}/groups/{groupId}/learners/{userEmail}',
    'DELETE',
  ] as const
}

export function getDeleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .groups(params2)
        .learners(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmailMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdLearnersPendingSubmissionQueryKey(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'offerings',
    '/offerings/{offeringId}/learners/pending-submission',
    params,
    keyArgs,
  ] as const
}

export function getOfferingsOfferingIdLearnersPendingSubmissionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<
    ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdLearnersPendingSubmissionQueryKey>
  >({
    queryKey: getOfferingsOfferingIdLearnersPendingSubmissionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .learners['pending-submission'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdLearnersPendingSubmission<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdLearnersPendingSubmissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdLearnersPendingSubmissionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdLearnersPendingSubmission<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.offerings>['learners']['pending-submission']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdLearnersPendingSubmissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdLearnersPendingSubmissionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOfferingsOfferingIdMetadataCategoryMutationKey() {
  return ['offerings', '/offerings/{offeringId}/metadata/category', 'PUT'] as const
}

export function getPutOfferingsOfferingIdMetadataCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['metadata']['category']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['category']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.offerings>['metadata']['category']['put']>[0]
      options?: Parameters<ReturnType<typeof client.offerings>['metadata']['category']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOfferingsOfferingIdMetadataCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).metadata.category.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOfferingsOfferingIdMetadataCategory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.offerings>['metadata']['category']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['category']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.offerings>['metadata']['category']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.offerings>['metadata']['category']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOfferingsOfferingIdMetadataCategoryMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutOfferingsOfferingIdMetadataLevelMutationKey() {
  return ['offerings', '/offerings/{offeringId}/metadata/level', 'PUT'] as const
}

export function getPutOfferingsOfferingIdMetadataLevelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['level']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['level']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[0]
      options?: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOfferingsOfferingIdMetadataLevelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).metadata.level.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOfferingsOfferingIdMetadataLevel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['level']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['level']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[0]
          options?: Parameters<ReturnType<typeof client.offerings>['metadata']['level']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOfferingsOfferingIdMetadataLevelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutOfferingsOfferingIdMetadataTagsMutationKey() {
  return ['offerings', '/offerings/{offeringId}/metadata/tags', 'PUT'] as const
}

export function getPutOfferingsOfferingIdMetadataTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['tags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOfferingsOfferingIdMetadataTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).metadata.tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOfferingsOfferingIdMetadataTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['tags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['tags']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[0]
          options?: Parameters<ReturnType<typeof client.offerings>['metadata']['tags']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOfferingsOfferingIdMetadataTagsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutOfferingsOfferingIdMetadataTopicMutationKey() {
  return ['offerings', '/offerings/{offeringId}/metadata/topic', 'PUT'] as const
}

export function getPutOfferingsOfferingIdMetadataTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['topic']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['topic']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[0]
      options?: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOfferingsOfferingIdMetadataTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).metadata.topic.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOfferingsOfferingIdMetadataTopic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['topic']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['metadata']['topic']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[0]
          options?: Parameters<ReturnType<typeof client.offerings>['metadata']['topic']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOfferingsOfferingIdMetadataTopicMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdUsersQueryKey(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offerings', '/offerings/{offeringId}/users', params, keyArgs] as const
}

export function getOfferingsOfferingIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: Parameters<ReturnType<typeof client.offerings>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdUsersQueryKey>
  >({
    queryKey: getOfferingsOfferingIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.offerings>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOfferingsOfferingIdUsersMutationKey() {
  return ['offerings', '/offerings/{offeringId}/users', 'POST'] as const
}

export function getPostOfferingsOfferingIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.offerings>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.offerings>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfferingsOfferingIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfferingsOfferingIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.offerings>['users']['post']>[0]
          options?: Parameters<ReturnType<typeof client.offerings>['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfferingsOfferingIdUsersMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdUsersMarkerEmailMarksQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/users/{markerEmail}/marks',
    params,
    params2,
  ] as const
}

export function getOfferingsOfferingIdUsersMarkerEmailMarksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdUsersMarkerEmailMarksQueryKey>
  >({
    queryKey: getOfferingsOfferingIdUsersMarkerEmailMarksQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .users(params2)
        .marks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdUsersMarkerEmailMarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdUsersMarkerEmailMarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdUsersMarkerEmailMarksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdUsersMarkerEmailMarks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdUsersMarkerEmailMarksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdUsersMarkerEmailMarksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOfferingsOfferingIdUsersMarkerEmailMarksMutationKey() {
  return ['offerings', '/offerings/{offeringId}/users/{markerEmail}/marks', 'POST'] as const
}

export function getPostOfferingsOfferingIdUsersMarkerEmailMarksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfferingsOfferingIdUsersMarkerEmailMarksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .users(params2)
        .marks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfferingsOfferingIdUsersMarkerEmailMarks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfferingsOfferingIdUsersMarkerEmailMarksMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOfferingsOfferingIdUsersMarkerEmailMarksMutationKey() {
  return ['offerings', '/offerings/{offeringId}/users/{markerEmail}/marks', 'DELETE'] as const
}

export function getDeleteOfferingsOfferingIdUsersMarkerEmailMarksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOfferingsOfferingIdUsersMarkerEmailMarksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .users(params2)
        .marks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOfferingsOfferingIdUsersMarkerEmailMarks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOfferingsOfferingIdUsersMarkerEmailMarksMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOfferingsOfferingIdUsersUserEmailMutationKey() {
  return ['offerings', '/offerings/{offeringId}/users/{userEmail}', 'DELETE'] as const
}

export function getDeleteOfferingsOfferingIdUsersUserEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOfferingsOfferingIdUsersUserEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.offerings(params).users(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOfferingsOfferingIdUsersUserEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['users']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOfferingsOfferingIdUsersUserEmailMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdMutationKey() {
  return [
    'offerings',
    '/offerings/{offeringId}/users/{userEmail}/assessments/{assessmentId}',
    'DELETE',
  ] as const
}

export function getDeleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .users(params2)
        .assessments(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOfferingsOfferingIdUsersUserEmailBadgesAwardMutationKey() {
  return ['offerings', '/offerings/{offeringId}/users/{userEmail}/badges/award', 'POST'] as const
}

export function getPostOfferingsOfferingIdUsersUserEmailBadgesAwardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfferingsOfferingIdUsersUserEmailBadgesAwardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .offerings(params)
        .users(params2)
        .badges.award.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfferingsOfferingIdUsersUserEmailBadgesAward<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.offerings>['users']>['badges']['award']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfferingsOfferingIdUsersUserEmailBadgesAwardMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryKey(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
) {
  return [
    'offerings',
    '/offerings/{offeringId}/users/{userEmail}/submissions/open-response',
    params,
    params2,
  ] as const
}

export function getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['users']
        >['submissions']['open-response']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['users']
        >['submissions']['open-response']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['users']>['submissions']['open-response']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.offerings>['users']
          >['submissions']['open-response']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryKey>
  >({
    queryKey: getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .offerings(params)
        .users(params2)
        .submissions['open-response'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['users']
        >['submissions']['open-response']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['users']
        >['submissions']['open-response']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['users']
              >['submissions']['open-response']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.offerings>['users']
      >['submissions']['open-response']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['users']
        >['submissions']['open-response']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.offerings>['users']
        >['submissions']['open-response']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.offerings>[0],
  params2: Parameters<ReturnType<typeof client.offerings>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.offerings>['users']
              >['submissions']['open-response']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.offerings>['users']
      >['submissions']['open-response']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrgQueryKey() {
  return ['org', '/org'] as const
}

export function getOrgQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.get>>['error'], null>,
>(options?: Parameters<typeof client.org.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgQueryKey>
  >({
    queryKey: getOrgQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.org.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrg<
  TData = Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrg<
  TData = Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersAllProgressQueryKey(
  options?: Parameters<typeof client.users.all.progress.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/all/progress', keyArgs] as const
}

export function getUsersAllProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.all.progress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.all.progress.get>>['error'], null>,
>(options?: Parameters<typeof client.users.all.progress.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.all.progress.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersAllProgressQueryKey>
  >({
    queryKey: getUsersAllProgressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.all.progress.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersAllProgress<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.all.progress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.all.progress.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.all.progress.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersAllProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.all.progress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersAllProgressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersAllProgress<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.all.progress.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.all.progress.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.all.progress.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersAllProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.all.progress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersAllProgressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserEmailQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userEmail}', params] as const
}

export function getUsersUserEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserEmailQueryKey>
  >({
    queryKey: getUsersUserEmailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserEmailQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserEmailQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchUsersUserEmailMutationKey() {
  return ['users', '/users/{userEmail}', 'PATCH'] as const
}

export function getPatchUsersUserEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserEmail<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserEmailMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserEmailBadgesQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userEmail}/badges', params] as const
}

export function getUsersUserEmailBadgesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['badges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserEmailBadgesQueryKey>
  >({
    queryKey: getUsersUserEmailBadgesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .badges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserEmailBadges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['badges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserEmailBadgesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserEmailBadges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['badges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserEmailBadgesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersUserEmailInviteEmailMutationKey() {
  return ['users', '/users/{userEmail}/invite-email', 'POST'] as const
}

export function getPostUsersUserEmailInviteEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['invite-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['invite-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserEmailInviteEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params)['invite-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserEmailInviteEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['invite-email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['invite-email']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['invite-email']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserEmailInviteEmailMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserEmailOfferingsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userEmail}/offerings', params] as const
}

export function getUsersUserEmailOfferingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['offerings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserEmailOfferingsQueryKey>
  >({
    queryKey: getUsersUserEmailOfferingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .offerings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserEmailOfferings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['offerings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserEmailOfferingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserEmailOfferings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['offerings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserEmailOfferingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersUserEmailOfferingsMutationKey() {
  return ['users', '/users/{userEmail}/offerings', 'POST'] as const
}

export function getPostUsersUserEmailOfferingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['offerings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['offerings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserEmailOfferingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).offerings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserEmailOfferings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['offerings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['offerings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserEmailOfferingsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserEmailOfferingsOfferingIdProgressQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['offerings']>[0],
) {
  return ['users', '/users/{userEmail}/offerings/{offeringId}/progress', params, params2] as const
}

export function getUsersUserEmailOfferingsOfferingIdProgressQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['offerings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserEmailOfferingsOfferingIdProgressQueryKey>
  >({
    queryKey: getUsersUserEmailOfferingsOfferingIdProgressQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .offerings(params2)
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserEmailOfferingsOfferingIdProgress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['offerings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailOfferingsOfferingIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserEmailOfferingsOfferingIdProgressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserEmailOfferingsOfferingIdProgress<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['offerings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailOfferingsOfferingIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserEmailOfferingsOfferingIdProgressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersUserEmailPermissionsPermissionNameMutationKey() {
  return ['users', '/users/{userEmail}/permissions/{permissionName}', 'POST'] as const
}

export function getPostUsersUserEmailPermissionsPermissionNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['permissions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserEmailPermissionsPermissionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).permissions(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserEmailPermissionsPermissionName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['permissions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['permissions']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['permissions']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserEmailPermissionsPermissionNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserEmailProgressQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userEmail}/progress', params] as const
}

export function getUsersUserEmailProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['progress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserEmailProgressQueryKey>
  >({
    queryKey: getUsersUserEmailProgressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserEmailProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersUserEmailProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersUserEmailProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserEmailProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersUserEmailProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUsersUserEmailSuspendMutationKey() {
  return ['users', '/users/{userEmail}/suspend', 'PUT'] as const
}

export function getPutUsersUserEmailSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['suspend']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['suspend']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserEmailSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).suspend.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserEmailSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['suspend']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['suspend']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['suspend']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserEmailSuspendMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserEmailTransferMutationKey() {
  return ['users', '/users/{userEmail}/transfer', 'PATCH'] as const
}

export function getPatchUsersUserEmailTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['transfer']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['transfer']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserEmailTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).transfer.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserEmailTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['transfer']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['transfer']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['transfer']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserEmailTransferMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
