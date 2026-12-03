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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1CoursesQueryKey(options?: Parameters<typeof client.v1.courses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses', keyArgs] as const
}

export function getV1CoursesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.courses.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.courses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesQueryKey>
  >({
    queryKey: getV1CoursesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.courses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Courses<
  TData = Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.courses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.courses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CoursesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Courses<
  TData = Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.courses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.courses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CoursesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1CoursesMutationKey() {
  return ['v1', '/v1/courses', 'POST'] as const
}

export function getPostV1CoursesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.courses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.courses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.courses.post>[0]
      options?: Parameters<typeof client.v1.courses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CoursesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Courses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.courses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.courses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.courses.post>[0]
          options?: Parameters<typeof client.v1.courses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CoursesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CoursesCourseIdAliasesQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/aliases', params, keyArgs] as const
}

export function getV1CoursesCourseIdAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdAliasesQueryKey>
  >({
    queryKey: getV1CoursesCourseIdAliasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdAliasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CoursesCourseIdAliasesMutationKey() {
  return ['v1', '/v1/courses/{courseId}/aliases', 'POST'] as const
}

export function getPostV1CoursesCourseIdAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CoursesCourseIdAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CoursesCourseIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CoursesCourseIdAliasesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1CoursesCourseIdAliasesAliasMutationKey() {
  return ['v1', '/v1/courses/{courseId}/aliases/{alias}', 'DELETE'] as const
}

export function getDeleteV1CoursesCourseIdAliasesAliasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['aliases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CoursesCourseIdAliasesAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).aliases(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CoursesCourseIdAliasesAlias<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['aliases']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['aliases']>['delete']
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
  const mutationDefaults = getDeleteV1CoursesCourseIdAliasesAliasMutationOptions<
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

export function getV1CoursesCourseIdAnnouncementsQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/announcements', params, keyArgs] as const
}

export function getV1CoursesCourseIdAnnouncementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdAnnouncementsQueryKey>
  >({
    queryKey: getV1CoursesCourseIdAnnouncementsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .announcements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdAnnouncements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdAnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdAnnouncementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdAnnouncements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdAnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdAnnouncementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CoursesCourseIdAnnouncementsMutationKey() {
  return ['v1', '/v1/courses/{courseId}/announcements', 'POST'] as const
}

export function getPostV1CoursesCourseIdAnnouncementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CoursesCourseIdAnnouncementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).announcements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CoursesCourseIdAnnouncements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CoursesCourseIdAnnouncementsMutationOptions<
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

export function getV1CoursesCourseIdAnnouncementsIdQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/announcements/{id}', params, params2] as const
}

export function getV1CoursesCourseIdAnnouncementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdAnnouncementsIdQueryKey>
  >({
    queryKey: getV1CoursesCourseIdAnnouncementsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .announcements(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdAnnouncementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdAnnouncementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdAnnouncementsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdAnnouncementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdAnnouncementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdAnnouncementsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1CoursesCourseIdAnnouncementsIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/announcements/{id}', 'DELETE'] as const
}

export function getDeleteV1CoursesCourseIdAnnouncementsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CoursesCourseIdAnnouncementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .announcements(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CoursesCourseIdAnnouncementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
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
  const mutationDefaults = getDeleteV1CoursesCourseIdAnnouncementsIdMutationOptions<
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

export function getPatchV1CoursesCourseIdAnnouncementsIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/announcements/{id}', 'PATCH'] as const
}

export function getPatchV1CoursesCourseIdAnnouncementsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CoursesCourseIdAnnouncementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .announcements(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CoursesCourseIdAnnouncementsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['patch']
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
  const mutationDefaults = getPatchV1CoursesCourseIdAnnouncementsIdMutationOptions<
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

export function getV1CoursesCourseIdCourseWorkQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/courseWork', params, keyArgs] as const
}

export function getV1CoursesCourseIdCourseWorkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdCourseWorkQueryKey>
  >({
    queryKey: getV1CoursesCourseIdCourseWorkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWork.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdCourseWork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdCourseWorkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdCourseWork<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdCourseWorkQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CoursesCourseIdCourseWorkMutationKey() {
  return ['v1', '/v1/courses/{courseId}/courseWork', 'POST'] as const
}

export function getPostV1CoursesCourseIdCourseWorkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CoursesCourseIdCourseWorkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).courseWork.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CoursesCourseIdCourseWork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CoursesCourseIdCourseWorkMutationOptions<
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

export function getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.courses>['courseWork']
          >['studentSubmissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryKey>
  >({
    queryKey: getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWork(params2)
        .studentSubmissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.courses>['courseWork']
              >['studentSubmissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.courses>['courseWork']
              >['studentSubmissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
) {
  return [
    'v1',
    '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryKey>
  >({
    queryKey: getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWork(params2)
        .studentSubmissions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdMutationKey() {
  return [
    'v1',
    '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}',
    'PATCH',
  ] as const
}

export function getPatchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWork(params2)
        .studentSubmissions(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
            >['patch']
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
    getPatchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdMutationOptions<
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

export function getV1CoursesCourseIdCourseWorkIdQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/courseWork/{id}', params, params2] as const
}

export function getV1CoursesCourseIdCourseWorkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdCourseWorkIdQueryKey>
  >({
    queryKey: getV1CoursesCourseIdCourseWorkIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWork(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdCourseWorkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdCourseWorkIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdCourseWorkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdCourseWorkIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1CoursesCourseIdCourseWorkIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/courseWork/{id}', 'DELETE'] as const
}

export function getDeleteV1CoursesCourseIdCourseWorkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CoursesCourseIdCourseWorkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWork(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CoursesCourseIdCourseWorkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['delete']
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
  const mutationDefaults = getDeleteV1CoursesCourseIdCourseWorkIdMutationOptions<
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

export function getPatchV1CoursesCourseIdCourseWorkIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/courseWork/{id}', 'PATCH'] as const
}

export function getPatchV1CoursesCourseIdCourseWorkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CoursesCourseIdCourseWorkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWork(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CoursesCourseIdCourseWorkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['patch']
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
  const mutationDefaults = getPatchV1CoursesCourseIdCourseWorkIdMutationOptions<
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

export function getV1CoursesCourseIdCourseWorkMaterialsQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials', params, keyArgs] as const
}

export function getV1CoursesCourseIdCourseWorkMaterialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdCourseWorkMaterialsQueryKey>
  >({
    queryKey: getV1CoursesCourseIdCourseWorkMaterialsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWorkMaterials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdCourseWorkMaterials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkMaterialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdCourseWorkMaterialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdCourseWorkMaterials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkMaterialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdCourseWorkMaterialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CoursesCourseIdCourseWorkMaterialsMutationKey() {
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials', 'POST'] as const
}

export function getPostV1CoursesCourseIdCourseWorkMaterialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CoursesCourseIdCourseWorkMaterialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWorkMaterials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CoursesCourseIdCourseWorkMaterials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']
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
  const mutationDefaults = getPostV1CoursesCourseIdCourseWorkMaterialsMutationOptions<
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

export function getV1CoursesCourseIdCourseWorkMaterialsIdQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials/{id}', params, params2] as const
}

export function getV1CoursesCourseIdCourseWorkMaterialsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdCourseWorkMaterialsIdQueryKey>
  >({
    queryKey: getV1CoursesCourseIdCourseWorkMaterialsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWorkMaterials(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdCourseWorkMaterialsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkMaterialsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdCourseWorkMaterialsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdCourseWorkMaterialsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdCourseWorkMaterialsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdCourseWorkMaterialsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1CoursesCourseIdCourseWorkMaterialsIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials/{id}', 'DELETE'] as const
}

export function getDeleteV1CoursesCourseIdCourseWorkMaterialsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CoursesCourseIdCourseWorkMaterialsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWorkMaterials(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CoursesCourseIdCourseWorkMaterialsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['delete']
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
  const mutationDefaults = getDeleteV1CoursesCourseIdCourseWorkMaterialsIdMutationOptions<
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

export function getPatchV1CoursesCourseIdCourseWorkMaterialsIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials/{id}', 'PATCH'] as const
}

export function getPatchV1CoursesCourseIdCourseWorkMaterialsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CoursesCourseIdCourseWorkMaterialsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .courseWorkMaterials(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CoursesCourseIdCourseWorkMaterialsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['patch']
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
  const mutationDefaults = getPatchV1CoursesCourseIdCourseWorkMaterialsIdMutationOptions<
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

export function getV1CoursesCourseIdStudentsQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/students', params, keyArgs] as const
}

export function getV1CoursesCourseIdStudentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['students']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdStudentsQueryKey>
  >({
    queryKey: getV1CoursesCourseIdStudentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdStudentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdStudents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdStudentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['students']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdStudentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CoursesCourseIdStudentsMutationKey() {
  return ['v1', '/v1/courses/{courseId}/students', 'POST'] as const
}

export function getPostV1CoursesCourseIdStudentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CoursesCourseIdStudentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).students.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CoursesCourseIdStudents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.courses>['students']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CoursesCourseIdStudentsMutationOptions<TError, TOnMutateResult>(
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

export function getV1CoursesCourseIdStudentsUserIdQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/students/{userId}', params, params2] as const
}

export function getV1CoursesCourseIdStudentsUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdStudentsUserIdQueryKey>
  >({
    queryKey: getV1CoursesCourseIdStudentsUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .students(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdStudentsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdStudentsUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdStudentsUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdStudentsUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdStudentsUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdStudentsUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1CoursesCourseIdStudentsUserIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/students/{userId}', 'DELETE'] as const
}

export function getDeleteV1CoursesCourseIdStudentsUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CoursesCourseIdStudentsUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .students(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CoursesCourseIdStudentsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['students']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['students']>['delete']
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
  const mutationDefaults = getDeleteV1CoursesCourseIdStudentsUserIdMutationOptions<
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

export function getV1CoursesCourseIdTeachersQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/teachers', params, keyArgs] as const
}

export function getV1CoursesCourseIdTeachersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdTeachersQueryKey>
  >({
    queryKey: getV1CoursesCourseIdTeachersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdTeachersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdTeachers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdTeachersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdTeachersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CoursesCourseIdTeachersMutationKey() {
  return ['v1', '/v1/courses/{courseId}/teachers', 'POST'] as const
}

export function getPostV1CoursesCourseIdTeachersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CoursesCourseIdTeachersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).teachers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CoursesCourseIdTeachers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CoursesCourseIdTeachersMutationOptions<TError, TOnMutateResult>(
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

export function getV1CoursesCourseIdTeachersUserIdQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/teachers/{userId}', params, params2] as const
}

export function getV1CoursesCourseIdTeachersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdTeachersUserIdQueryKey>
  >({
    queryKey: getV1CoursesCourseIdTeachersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .teachers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdTeachersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdTeachersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdTeachersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdTeachersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdTeachersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdTeachersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1CoursesCourseIdTeachersUserIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/teachers/{userId}', 'DELETE'] as const
}

export function getDeleteV1CoursesCourseIdTeachersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CoursesCourseIdTeachersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .courses(params)
        .teachers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CoursesCourseIdTeachersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['delete']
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
  const mutationDefaults = getDeleteV1CoursesCourseIdTeachersUserIdMutationOptions<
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

export function getV1CoursesCourseIdTopicsQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/topics', params, keyArgs] as const
}

export function getV1CoursesCourseIdTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdTopicsQueryKey>
  >({
    queryKey: getV1CoursesCourseIdTopicsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1CoursesCourseIdTopicsMutationKey() {
  return ['v1', '/v1/courses/{courseId}/topics', 'POST'] as const
}

export function getPostV1CoursesCourseIdTopicsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CoursesCourseIdTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).topics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CoursesCourseIdTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CoursesCourseIdTopicsMutationOptions<TError, TOnMutateResult>(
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

export function getV1CoursesCourseIdTopicsIdQueryKey(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
) {
  return ['v1', '/v1/courses/{courseId}/topics/{id}', params, params2] as const
}

export function getV1CoursesCourseIdTopicsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesCourseIdTopicsIdQueryKey>
  >({
    queryKey: getV1CoursesCourseIdTopicsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .topics(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesCourseIdTopicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdTopicsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CoursesCourseIdTopicsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CoursesCourseIdTopicsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesCourseIdTopicsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CoursesCourseIdTopicsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1CoursesCourseIdTopicsIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/topics/{id}', 'DELETE'] as const
}

export function getDeleteV1CoursesCourseIdTopicsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CoursesCourseIdTopicsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).topics(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CoursesCourseIdTopicsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']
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
  const mutationDefaults = getDeleteV1CoursesCourseIdTopicsIdMutationOptions<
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

export function getPatchV1CoursesCourseIdTopicsIdMutationKey() {
  return ['v1', '/v1/courses/{courseId}/topics/{id}', 'PATCH'] as const
}

export function getPatchV1CoursesCourseIdTopicsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CoursesCourseIdTopicsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).topics(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CoursesCourseIdTopicsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  params2: Parameters<ReturnType<typeof client.v1.courses>['topics']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']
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
  const mutationDefaults = getPatchV1CoursesCourseIdTopicsIdMutationOptions<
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

export function getV1CoursesIdQueryKey(params: Parameters<typeof client.v1.courses>[0]) {
  return ['v1', '/v1/courses/{id}', params] as const
}

export function getV1CoursesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: Parameters<ReturnType<typeof client.v1.courses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CoursesIdQueryKey>
  >({
    queryKey: getV1CoursesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .courses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CoursesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CoursesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CoursesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CoursesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CoursesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1CoursesIdMutationKey() {
  return ['v1', '/v1/courses/{id}', 'PUT'] as const
}

export function getPutV1CoursesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.courses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CoursesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CoursesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.courses>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.courses>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1CoursesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1CoursesIdMutationKey() {
  return ['v1', '/v1/courses/{id}', 'DELETE'] as const
}

export function getDeleteV1CoursesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CoursesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CoursesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.courses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1CoursesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1CoursesIdMutationKey() {
  return ['v1', '/v1/courses/{id}', 'PATCH'] as const
}

export function getPatchV1CoursesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.courses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.courses>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.courses>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.courses>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1CoursesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.courses(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1CoursesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.courses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.courses>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.courses>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.courses>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1CoursesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1InvitationsQueryKey(
  options?: Parameters<typeof client.v1.invitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/invitations', keyArgs] as const
}

export function getV1InvitationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.invitations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1InvitationsQueryKey>
  >({
    queryKey: getV1InvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Invitations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1InvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Invitations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1InvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1InvitationsMutationKey() {
  return ['v1', '/v1/invitations', 'POST'] as const
}

export function getPostV1InvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.invitations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.invitations.post>[0]
      options?: Parameters<typeof client.v1.invitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Invitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.invitations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.invitations.post>[0]
          options?: Parameters<typeof client.v1.invitations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1InvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1InvitationsIdQueryKey(params: Parameters<typeof client.v1.invitations>[0]) {
  return ['v1', '/v1/invitations/{id}', params] as const
}

export function getV1InvitationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invitations>[0],
  options?: Parameters<ReturnType<typeof client.v1.invitations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InvitationsIdQueryKey>
  >({
    queryKey: getV1InvitationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .invitations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1InvitationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invitations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvitationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.invitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1InvitationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1InvitationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invitations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvitationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.invitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1InvitationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1InvitationsIdMutationKey() {
  return ['v1', '/v1/invitations/{id}', 'DELETE'] as const
}

export function getDeleteV1InvitationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1InvitationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invitations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1InvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.invitations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1InvitationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RegistrationsMutationKey() {
  return ['v1', '/v1/registrations', 'POST'] as const
}

export function getPostV1RegistrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.registrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.registrations.post>[0]
      options?: Parameters<typeof client.v1.registrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Registrations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.registrations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.registrations.post>[0]
          options?: Parameters<typeof client.v1.registrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1RegistrationsRegistrationIdMutationKey() {
  return ['v1', '/v1/registrations/{registrationId}', 'DELETE'] as const
}

export function getDeleteV1RegistrationsRegistrationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.registrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RegistrationsRegistrationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registrations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RegistrationsRegistrationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registrations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.registrations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.registrations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1RegistrationsRegistrationIdMutationOptions<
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

export function getV1UserProfilesStudentIdGuardianInvitationsQueryKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userProfiles/{studentId}/guardianInvitations', params, keyArgs] as const
}

export function getV1UserProfilesStudentIdGuardianInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserProfilesStudentIdGuardianInvitationsQueryKey>
  >({
    queryKey: getV1UserProfilesStudentIdGuardianInvitationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .userProfiles(params)
        .guardianInvitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserProfilesStudentIdGuardianInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesStudentIdGuardianInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UserProfilesStudentIdGuardianInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UserProfilesStudentIdGuardianInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesStudentIdGuardianInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UserProfilesStudentIdGuardianInvitationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1UserProfilesStudentIdGuardianInvitationsMutationKey() {
  return ['v1', '/v1/userProfiles/{studentId}/guardianInvitations', 'POST'] as const
}

export function getPostV1UserProfilesStudentIdGuardianInvitationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.userProfiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UserProfilesStudentIdGuardianInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .userProfiles(params)
        .guardianInvitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UserProfilesStudentIdGuardianInvitations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['post']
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
  const mutationDefaults = getPostV1UserProfilesStudentIdGuardianInvitationsMutationOptions<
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

export function getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
) {
  return [
    'v1',
    '/v1/userProfiles/{studentId}/guardianInvitations/{invitationId}',
    params,
    params2,
  ] as const
}

export function getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryKey>
  >({
    queryKey: getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .userProfiles(params)
        .guardianInvitations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserProfilesStudentIdGuardianInvitationsInvitationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UserProfilesStudentIdGuardianInvitationsInvitationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1UserProfilesStudentIdGuardianInvitationsInvitationIdMutationKey() {
  return ['v1', '/v1/userProfiles/{studentId}/guardianInvitations/{invitationId}', 'PATCH'] as const
}

export function getPatchV1UserProfilesStudentIdGuardianInvitationsInvitationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1UserProfilesStudentIdGuardianInvitationsInvitationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .userProfiles(params)
        .guardianInvitations(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1UserProfilesStudentIdGuardianInvitationsInvitationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['patch']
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
    getPatchV1UserProfilesStudentIdGuardianInvitationsInvitationIdMutationOptions<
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

export function getV1UserProfilesStudentIdGuardiansQueryKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userProfiles/{studentId}/guardians', params, keyArgs] as const
}

export function getV1UserProfilesStudentIdGuardiansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserProfilesStudentIdGuardiansQueryKey>
  >({
    queryKey: getV1UserProfilesStudentIdGuardiansQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .userProfiles(params)
        .guardians.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserProfilesStudentIdGuardians<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesStudentIdGuardiansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UserProfilesStudentIdGuardiansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UserProfilesStudentIdGuardians<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesStudentIdGuardiansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UserProfilesStudentIdGuardiansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1UserProfilesStudentIdGuardiansGuardianIdQueryKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
) {
  return ['v1', '/v1/userProfiles/{studentId}/guardians/{guardianId}', params, params2] as const
}

export function getV1UserProfilesStudentIdGuardiansGuardianIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserProfilesStudentIdGuardiansGuardianIdQueryKey>
  >({
    queryKey: getV1UserProfilesStudentIdGuardiansGuardianIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .userProfiles(params)
        .guardians(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserProfilesStudentIdGuardiansGuardianId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesStudentIdGuardiansGuardianIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UserProfilesStudentIdGuardiansGuardianIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UserProfilesStudentIdGuardiansGuardianId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesStudentIdGuardiansGuardianIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UserProfilesStudentIdGuardiansGuardianIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1UserProfilesStudentIdGuardiansGuardianIdMutationKey() {
  return ['v1', '/v1/userProfiles/{studentId}/guardians/{guardianId}', 'DELETE'] as const
}

export function getDeleteV1UserProfilesStudentIdGuardiansGuardianIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UserProfilesStudentIdGuardiansGuardianIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .userProfiles(params)
        .guardians(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UserProfilesStudentIdGuardiansGuardianId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  params2: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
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
  const mutationDefaults = getDeleteV1UserProfilesStudentIdGuardiansGuardianIdMutationOptions<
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

export function getV1UserProfilesUserIdQueryKey(
  params: Parameters<typeof client.v1.userProfiles>[0],
) {
  return ['v1', '/v1/userProfiles/{userId}', params] as const
}

export function getV1UserProfilesUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserProfilesUserIdQueryKey>
  >({
    queryKey: getV1UserProfilesUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .userProfiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserProfilesUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UserProfilesUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UserProfilesUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userProfiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserProfilesUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userProfiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UserProfilesUserIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
