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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1CoursesQueryKey(options?: Parameters<typeof client.v1.courses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses', keyArgs] as const
}

export function getV1CoursesQueryOptions(options?: Parameters<typeof client.v1.courses.get>[0]) {
  return {
    queryKey: getV1CoursesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.courses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Courses<
  TData = Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.courses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.courses.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CoursesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.courses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CoursesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.courses.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.courses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.courses.post>[0]
            options?: Parameters<typeof client.v1.courses.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/aliases', toValue(params), keyArgs] as const
}

export function getV1CoursesCourseIdAliasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['aliases']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdAliasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['aliases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdAliasesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdAliasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .aliases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
      const { data, error } = await client.v1.courses(toValue(params)).aliases.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['aliases']>[0]>,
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
      const { data, error } = await client.v1
        .courses(toValue(params))
        .aliases(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['aliases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/announcements', toValue(params), keyArgs] as const
}

export function getV1CoursesCourseIdAnnouncementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['announcements']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdAnnouncementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .announcements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['announcements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdAnnouncementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdAnnouncementsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .announcements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
      const { data, error } = await client.v1
        .courses(toValue(params))
        .announcements.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0]>,
) {
  return [
    'v1',
    '/v1/courses/{courseId}/announcements/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1CoursesCourseIdAnnouncementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdAnnouncementsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .announcements(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdAnnouncementsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdAnnouncementsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .announcements(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0]>,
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
        .courses(toValue(params))
        .announcements(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.courses>['announcements']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0]>,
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
        .courses(toValue(params))
        .announcements(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['announcements']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/courseWork', toValue(params), keyArgs] as const
}

export function getV1CoursesCourseIdCourseWorkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWork']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdCourseWorkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .courseWork.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdCourseWorkQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdCourseWorkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .courseWork.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
      const { data, error } = await client.v1
        .courses(toValue(params))
        .courseWork.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .courseWork(toValue(params2))
        .studentSubmissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .courseWork(toValue(params2))
          .studentSubmissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .courseWork(toValue(params2))
        .studentSubmissions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.courses>['courseWork']
                  >['studentSubmissions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.courses>['courseWork']
                  >['studentSubmissions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .courseWork(toValue(params2))
          .studentSubmissions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
    >[0]
  >,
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
        .courses(toValue(params))
        .courseWork(toValue(params2))
        .studentSubmissions(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['studentSubmissions']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.v1.courses>['courseWork']
                  >['studentSubmissions']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
) {
  return [
    'v1',
    '/v1/courses/{courseId}/courseWork/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1CoursesCourseIdCourseWorkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdCourseWorkIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .courseWork(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['courseWork']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdCourseWorkIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdCourseWorkIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .courseWork(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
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
        .courses(toValue(params))
        .courseWork(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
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
        .courses(toValue(params))
        .courseWork(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['courseWork']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/courseWorkMaterials', toValue(params), keyArgs] as const
}

export function getV1CoursesCourseIdCourseWorkMaterialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdCourseWorkMaterialsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .courseWorkMaterials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdCourseWorkMaterialsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1CoursesCourseIdCourseWorkMaterialsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .courseWorkMaterials.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
        .courses(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0]
  >,
) {
  return [
    'v1',
    '/v1/courses/{courseId}/courseWorkMaterials/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1CoursesCourseIdCourseWorkMaterialsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdCourseWorkMaterialsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .courseWorkMaterials(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdCourseWorkMaterialsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdCourseWorkMaterialsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .courseWorkMaterials(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0]
  >,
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
        .courses(toValue(params))
        .courseWorkMaterials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0]
  >,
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
        .courses(toValue(params))
        .courseWorkMaterials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.courses>['courseWorkMaterials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['students']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/students', toValue(params), keyArgs] as const
}

export function getV1CoursesCourseIdStudentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['students']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdStudentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .students.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['students']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdStudentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdStudentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .students.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
      const { data, error } = await client.v1.courses(toValue(params)).students.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['students']>[0]>,
) {
  return [
    'v1',
    '/v1/courses/{courseId}/students/{userId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1CoursesCourseIdStudentsUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['students']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdStudentsUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .students(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['students']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['students']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdStudentsUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdStudentsUserIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .students(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['students']>[0]>,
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
        .courses(toValue(params))
        .students(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['students']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/teachers', toValue(params), keyArgs] as const
}

export function getV1CoursesCourseIdTeachersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['teachers']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdTeachersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .teachers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['teachers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdTeachersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdTeachersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .teachers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
      const { data, error } = await client.v1.courses(toValue(params)).teachers.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0]>,
) {
  return [
    'v1',
    '/v1/courses/{courseId}/teachers/{userId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1CoursesCourseIdTeachersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdTeachersUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .teachers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['teachers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdTeachersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdTeachersUserIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .teachers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0]>,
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
        .courses(toValue(params))
        .teachers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['teachers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/courses/{courseId}/topics', toValue(params), keyArgs] as const
}

export function getV1CoursesCourseIdTopicsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['topics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdTopicsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['topics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdTopicsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdTopicsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .topics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
      const { data, error } = await client.v1.courses(toValue(params)).topics.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['topics']>[0]>,
) {
  return ['v1', '/v1/courses/{courseId}/topics/{id}', toValue(params), toValue(params2)] as const
}

export function getV1CoursesCourseIdTopicsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['topics']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesCourseIdTopicsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .topics(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['topics']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesCourseIdTopicsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1CoursesCourseIdTopicsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .topics(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['topics']>[0]>,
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
      const { data, error } = await client.v1
        .courses(toValue(params))
        .topics(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['topics']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.courses>['topics']>['delete']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['topics']>[0]>,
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
      const { data, error } = await client.v1
        .courses(toValue(params))
        .topics(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.courses>['topics']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.courses>['topics']>['patch']>
            >,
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
        { mutationFn?: unknown }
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

export function getV1CoursesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
) {
  return ['v1', '/v1/courses/{id}', toValue(params)] as const
}

export function getV1CoursesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.courses>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CoursesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .courses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CoursesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.courses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CoursesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.courses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CoursesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .courses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1CoursesIdMutationKey() {
  return ['v1', '/v1/courses/{id}', 'PUT'] as const
}

export function getPutV1CoursesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
      const { data, error } = await client.v1.courses(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1CoursesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.courses>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
      const { data, error } = await client.v1.courses(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>) {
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
      const { data, error } = await client.v1.courses(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1InvitationsQueryOptions(
  options?: Parameters<typeof client.v1.invitations.get>[0],
) {
  return {
    queryKey: getV1InvitationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Invitations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.invitations.get>>, { error: null }>['data'],
          ReturnType<typeof getV1InvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1InvitationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.invitations.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.invitations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.invitations.post>[0]
            options?: Parameters<typeof client.v1.invitations.post>[1]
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

export function getV1InvitationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.invitations>[0]>,
) {
  return ['v1', '/v1/invitations/{id}', toValue(params)] as const
}

export function getV1InvitationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.invitations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.invitations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1InvitationsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .invitations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.invitations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.invitations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InvitationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.invitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InvitationsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .invitations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.invitations>[0]>) {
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
      const { data, error } = await client.v1.invitations(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.invitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.registrations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.registrations.post>[0]
            options?: Parameters<typeof client.v1.registrations.post>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.registrations>[0]>) {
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
      const { data, error } = await client.v1.registrations(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.registrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/userProfiles/{studentId}/guardianInvitations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1UserProfilesStudentIdGuardianInvitationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1UserProfilesStudentIdGuardianInvitationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .userProfiles(toValue(params))
        .guardianInvitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserProfilesStudentIdGuardianInvitationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1UserProfilesStudentIdGuardianInvitationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .userProfiles(toValue(params))
          .guardianInvitations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>) {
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
        .userProfiles(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0]
  >,
) {
  return [
    'v1',
    '/v1/userProfiles/{studentId}/guardianInvitations/{invitationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .userProfiles(toValue(params))
        .guardianInvitations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1UserProfilesStudentIdGuardianInvitationsInvitationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .userProfiles(toValue(params))
          .guardianInvitations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0]
  >,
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
        .userProfiles(toValue(params))
        .guardianInvitations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.userProfiles>['guardianInvitations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.userProfiles>['guardianInvitations']
                >['patch']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userProfiles/{studentId}/guardians', toValue(params), keyArgs] as const
}

export function getV1UserProfilesStudentIdGuardiansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UserProfilesStudentIdGuardiansQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .userProfiles(toValue(params))
        .guardians.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserProfilesStudentIdGuardiansQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1UserProfilesStudentIdGuardiansQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .userProfiles(toValue(params))
          .guardians.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UserProfilesStudentIdGuardiansGuardianIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0]>,
) {
  return [
    'v1',
    '/v1/userProfiles/{studentId}/guardians/{guardianId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1UserProfilesStudentIdGuardiansGuardianIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1UserProfilesStudentIdGuardiansGuardianIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .userProfiles(toValue(params))
        .guardians(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserProfilesStudentIdGuardiansGuardianIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV1UserProfilesStudentIdGuardiansGuardianIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .userProfiles(toValue(params))
          .guardians(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0]>,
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
        .userProfiles(toValue(params))
        .guardians(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.userProfiles>['guardians']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.userProfiles>['guardians']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
) {
  return ['v1', '/v1/userProfiles/{userId}', toValue(params)] as const
}

export function getV1UserProfilesUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.userProfiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UserProfilesUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .userProfiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userProfiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.userProfiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserProfilesUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1UserProfilesUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .userProfiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
