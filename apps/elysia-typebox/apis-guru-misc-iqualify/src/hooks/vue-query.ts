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

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getCourseMappingsQueryKey() {
  return ['course-mappings', '/course-mappings'] as const
}

export function getCourseMappingsQueryOptions(
  options?: Parameters<(typeof client)['course-mappings']['get']>[0],
) {
  return {
    queryKey: getCourseMappingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['course-mappings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['course-mappings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCourseMappingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['course-mappings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCourseMappingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['course-mappings'].get({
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

export function getCourseMappingsExternalcourseExternalCourseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']['externalcourse']>[0]>,
) {
  return [
    'course-mappings',
    '/course-mappings/externalcourse/{externalCourseId}',
    toValue(params),
  ] as const
}

export function getCourseMappingsExternalcourseExternalCourseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']['externalcourse']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCourseMappingsExternalcourseExternalCourseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['course-mappings']
        .externalcourse(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']['externalcourse']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['course-mappings']['externalcourse']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCourseMappingsExternalcourseExternalCourseIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCourseMappingsExternalcourseExternalCourseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['course-mappings']
          .externalcourse(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCourseMappingsOfferingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']>[0]>,
) {
  return ['course-mappings', '/course-mappings/{offeringId}', toValue(params)] as const
}

export function getCourseMappingsOfferingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['course-mappings']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCourseMappingsOfferingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['course-mappings'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['course-mappings']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCourseMappingsOfferingIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCourseMappingsOfferingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['course-mappings'](toValue(params)).get({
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['course-mappings']>>[0]>,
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
      const { data, error } = await client['course-mappings'](toValue(params))(
        toValue(params2),
      ).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['course-mappings']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['course-mappings']>>['put']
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['course-mappings']>>[0]>,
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
      const { data, error } = await client['course-mappings'](toValue(params))(
        toValue(params2),
      ).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['course-mappings']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['course-mappings']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['course-mappings']>>['delete']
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

export function getCoursesQueryOptions(options?: Parameters<typeof client.courses.get>[0]) {
  return {
    queryKey: getCoursesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.courses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCourses<
  TData = Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.courses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.courses.get>>, { error: null }>['data'],
          ReturnType<typeof getCoursesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.courses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCoursesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.courses.get({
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

export function getCoursesContentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
) {
  return ['courses', '/courses/{contentId}', toValue(params)] as const
}

export function getCoursesContentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.courses>['get']>[0],
) {
  return {
    queryKey: computed(() => getCoursesContentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .courses(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCoursesContentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCoursesContentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.courses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCoursesContentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .courses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCoursesContentIdActivationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
) {
  return ['courses', '/courses/{contentId}/activations', toValue(params)] as const
}

export function getCoursesContentIdActivationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.courses>['activations']['get']>[0],
) {
  return {
    queryKey: computed(() => getCoursesContentIdActivationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .courses(toValue(params))
        .activations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courses>['activations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCoursesContentIdActivationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCoursesContentIdActivationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .courses(toValue(params))
          .activations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>) {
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
      const { data, error } = await client
        .courses(toValue(params))
        .metadata.category.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courses>['metadata']['category']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.courses>['metadata']['category']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.courses>['metadata']['category']['put']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>) {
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
      const { data, error } = await client
        .courses(toValue(params))
        .metadata.level.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>) {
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
      const { data, error } = await client.courses(toValue(params)).metadata.tags.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>) {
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
      const { data, error } = await client
        .courses(toValue(params))
        .metadata.topic.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
) {
  return ['courses', '/courses/{contentId}/permissions', toValue(params)] as const
}

export function getCoursesContentIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: Parameters<ReturnType<typeof client.courses>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getCoursesContentIdPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .courses(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.courses>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCoursesContentIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCoursesContentIdPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .courses(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.courses>['permissions']>[0]>,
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
      const { data, error } = await client
        .courses(toValue(params))
        .permissions(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.courses>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.courses>['permissions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.courses>['permissions']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.courses>['permissions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.courses>['permissions']>['post']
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

export function getOfferingsQueryOptions(options?: Parameters<typeof client.offerings.get>[0]) {
  return {
    queryKey: getOfferingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offerings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOfferings<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.offerings.get>>, { error: null }>['data'],
          ReturnType<typeof getOfferingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOfferingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offerings.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.offerings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.offerings.post>[0]
            options?: Parameters<typeof client.offerings.post>[1]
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

export function getOfferingsCurrentQueryOptions(
  options?: Parameters<typeof client.offerings.current.get>[0],
) {
  return {
    queryKey: getOfferingsCurrentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offerings.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offerings.current.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offerings.current.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsCurrentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOfferingsCurrentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offerings.current.get({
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

export function getOfferingsFutureQueryKey() {
  return ['offerings', '/offerings/future'] as const
}

export function getOfferingsFutureQueryOptions(
  options?: Parameters<typeof client.offerings.future.get>[0],
) {
  return {
    queryKey: getOfferingsFutureQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offerings.future.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOfferingsFuture<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.future.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.offerings.future.get>>, { error: null }>['data'],
          ReturnType<typeof getOfferingsFutureQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.future.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOfferingsFutureQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offerings.future.get({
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

export function getOfferingsInfoTextPatternQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings.info>[0]>,
) {
  return ['offerings', '/offerings/info/{textPattern}', toValue(params)] as const
}

export function getOfferingsInfoTextPatternQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings.info>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings.info>['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsInfoTextPatternQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offerings
        .info(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings.info>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings.info>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsInfoTextPatternQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsInfoTextPatternQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offerings
          .info(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfferingsPastQueryKey() {
  return ['offerings', '/offerings/past'] as const
}

export function getOfferingsPastQueryOptions(
  options?: Parameters<typeof client.offerings.past.get>[0],
) {
  return {
    queryKey: getOfferingsPastQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offerings.past.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOfferingsPast<
  TData = Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offerings.past.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.offerings.past.get>>, { error: null }>['data'],
          ReturnType<typeof getOfferingsPastQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.past.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOfferingsPastQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offerings.past.get({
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

export function getOfferingsSummaryQueryKey(
  options?: Parameters<typeof client.offerings.summary.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offerings', '/offerings/summary', keyArgs] as const
}

export function getOfferingsSummaryQueryOptions(
  options?: Parameters<typeof client.offerings.summary.get>[0],
) {
  return {
    queryKey: getOfferingsSummaryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.offerings.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.offerings.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.offerings.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offerings.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOfferingsSummaryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.offerings.summary.get({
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

export function getOfferingsOfferingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}', toValue(params)] as const
}

export function getOfferingsOfferingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOfferingsOfferingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>) {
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
      const { data, error } = await client.offerings(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}/activities/openresponse', toValue(params)] as const
}

export function getOfferingsOfferingIdActivitiesOpenresponseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdActivitiesOpenresponseQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .activities.openresponse.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.offerings>['activities']['openresponse']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdActivitiesOpenresponseQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdActivitiesOpenresponseQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .activities.openresponse.get({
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

export function getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/activities/responses',
    toValue(params),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.activities.responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['activities']['responses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdAnalyticsActivitiesResponsesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.activities.responses.get({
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

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0]
  >,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/channels/{channelId}/comments',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['comments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.channels(toValue(params2))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdAnalyticsChannelsChannelIdCommentsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.channels(toValue(params2))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0]
  >,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/channels/{channelId}/posts',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['posts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.channels(toValue(params2))
        .posts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdAnalyticsChannelsChannelIdPostsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.channels(toValue(params2))
          .posts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0]
  >,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/channels/{channelId}/replies',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['channels']>['replies']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.channels(toValue(params2))
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['channels']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdAnalyticsChannelsChannelIdRepliesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.channels(toValue(params2))
          .replies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsLearnersProgressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/learners-progress',
    toValue(params),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsLearnersProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdAnalyticsLearnersProgressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics['learners-progress'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['learners-progress']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAnalyticsLearnersProgressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdAnalyticsLearnersProgressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics['learners-progress'].get({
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

export function getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/marks/assignments',
    toValue(params),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.marks.assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['marks']['assignments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdAnalyticsMarksAssignmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.marks.assignments.get({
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

export function getOfferingsOfferingIdAnalyticsMarksQuizzesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}/analytics/marks/quizzes', toValue(params)] as const
}

export function getOfferingsOfferingIdAnalyticsMarksQuizzesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdAnalyticsMarksQuizzesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.marks.quizzes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['marks']['quizzes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAnalyticsMarksQuizzesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdAnalyticsMarksQuizzesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.marks.quizzes.get({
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

export function getOfferingsOfferingIdAnalyticsPulsesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}/analytics/pulses', toValue(params)] as const
}

export function getOfferingsOfferingIdAnalyticsPulsesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdAnalyticsPulsesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.pulses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdAnalyticsPulsesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.pulses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsPulsesResponsesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/pulses/responses',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOfferingsOfferingIdAnalyticsPulsesResponsesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdAnalyticsPulsesResponsesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.pulses.responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.offerings>['analytics']['pulses']['responses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesResponsesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdAnalyticsPulsesResponsesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.pulses.responses.get({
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

export function getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0]
  >,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/pulses/{pulseId}/responses',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['analytics']['pulses']>['responses']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.pulses(toValue(params2))
        .responses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['pulses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdAnalyticsPulsesPulseIdResponsesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.pulses(toValue(params2))
          .responses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsSocialNotesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}/analytics/social-notes', toValue(params)] as const
}

export function getOfferingsOfferingIdAnalyticsSocialNotesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdAnalyticsSocialNotesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics['social-notes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.offerings>['analytics']['social-notes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAnalyticsSocialNotesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdAnalyticsSocialNotesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics['social-notes'].get({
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

export function getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/submissions/assignments',
    toValue(params),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['submissions']['assignments']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.submissions.assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.offerings
                >['analytics']['submissions']['assignments']['get']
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
                  typeof client.offerings
                >['analytics']['submissions']['assignments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdAnalyticsSubmissionsAssignmentsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.submissions.assignments.get({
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

export function getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']>[0]
  >,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/submissions/open-response/{assessmentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.submissions['open-response'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']['open-response']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.submissions['open-response'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
    >[0]
  >,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/analytics/submissions/{userEmail}/assignments/{assessmentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics.submissions(toValue(params2))
        .assignments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.offerings>['analytics']['submissions']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.offerings>['analytics']['submissions']>['assignments']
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
                    ReturnType<typeof client.offerings>['analytics']['submissions']
                  >['assignments']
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
                    ReturnType<typeof client.offerings>['analytics']['submissions']
                  >['assignments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics.submissions(toValue(params2))
          .assignments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdAnalyticsUnitReactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}/analytics/unit-reactions', toValue(params)] as const
}

export function getOfferingsOfferingIdAnalyticsUnitReactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdAnalyticsUnitReactionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .analytics['unit-reactions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.offerings>['analytics']['unit-reactions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAnalyticsUnitReactionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdAnalyticsUnitReactionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .analytics['unit-reactions'].get({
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

export function getOfferingsOfferingIdAssessmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}/assessments', toValue(params)] as const
}

export function getOfferingsOfferingIdAssessmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['assessments']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdAssessmentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .assessments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['assessments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdAssessmentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdAssessmentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .assessments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['assessments']>[0]>,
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
        .offerings(toValue(params))
        .assessments(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['assessments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['assessments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']>[0]
  >,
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
        .offerings(toValue(params))
        .assessments(toValue(params2))
        .documents(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['assessments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>['documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['assessments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>>[0]
  >,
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
        .offerings(toValue(params))
        .assessments(toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['assessments']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.offerings>['assessments']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}/badges', toValue(params)] as const
}

export function getOfferingsOfferingIdBadgesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['badges']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdBadgesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .badges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['badges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdBadgesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdBadgesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .badges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOfferingsOfferingIdChannelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}/channels', toValue(params)] as const
}

export function getOfferingsOfferingIdChannelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['channels']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdChannelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .channels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['channels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdChannelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdChannelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .channels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>) {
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
      const { data, error } = await client.offerings(toValue(params)).channels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['channels']>[0]>,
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
      const { data, error } = await client
        .offerings(toValue(params))
        .channels(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.offerings>['channels']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['channels']>[0]>,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/channels/{channelId}/learners',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfferingsOfferingIdChannelsChannelIdLearnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['channels']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdChannelsChannelIdLearnersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .channels(toValue(params2))
        .learners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['channels']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['channels']>['learners']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdChannelsChannelIdLearnersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdChannelsChannelIdLearnersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .channels(toValue(params2))
          .learners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['channels']>[0]>,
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
        .offerings(toValue(params))
        .channels(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['channels']>[0]>,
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
        .offerings(toValue(params))
        .channels(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['channels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
) {
  return ['offerings', '/offerings/{offeringId}/groups', toValue(params)] as const
}

export function getOfferingsOfferingIdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdGroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>) {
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
      const { data, error } = await client.offerings(toValue(params)).groups.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['groups']>[0]>,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/groups/{groupId}/learners',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfferingsOfferingIdGroupsGroupIdLearnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['groups']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdGroupsGroupIdLearnersQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .groups(toValue(params2))
        .learners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdGroupsGroupIdLearnersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdGroupsGroupIdLearnersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .groups(toValue(params2))
          .learners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['groups']>[0]>,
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
        .offerings(toValue(params))
        .groups(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>[0]
  >,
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
        .offerings(toValue(params))
        .groups(toValue(params2))
        .learners(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['groups']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.offerings>['groups']>['learners']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'offerings',
    '/offerings/{offeringId}/learners/pending-submission',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOfferingsOfferingIdLearnersPendingSubmissionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<
    ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdLearnersPendingSubmissionQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .learners['pending-submission'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.offerings>['learners']['pending-submission']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdLearnersPendingSubmissionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdLearnersPendingSubmissionQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .learners['pending-submission'].get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>) {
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
      const { data, error } = await client
        .offerings(toValue(params))
        .metadata.category.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>) {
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
      const { data, error } = await client
        .offerings(toValue(params))
        .metadata.level.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>) {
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
      const { data, error } = await client
        .offerings(toValue(params))
        .metadata.tags.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>) {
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
      const { data, error } = await client
        .offerings(toValue(params))
        .metadata.topic.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['offerings', '/offerings/{offeringId}/users', toValue(params), keyArgs] as const
}

export function getOfferingsOfferingIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: Parameters<ReturnType<typeof client.offerings>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.offerings>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOfferingsOfferingIdUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>) {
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
      const { data, error } = await client.offerings(toValue(params)).users.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/users/{markerEmail}/marks',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfferingsOfferingIdUsersMarkerEmailMarksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>[0],
) {
  return {
    queryKey: computed(() => getOfferingsOfferingIdUsersMarkerEmailMarksQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .users(toValue(params2))
        .marks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOfferingsOfferingIdUsersMarkerEmailMarksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdUsersMarkerEmailMarksQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .users(toValue(params2))
          .marks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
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
        .offerings(toValue(params))
        .users(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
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
        .offerings(toValue(params))
        .users(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.offerings>['users']>['marks']['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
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
      const { data, error } = await client
        .offerings(toValue(params))
        .users(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']>[0]
  >,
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
        .offerings(toValue(params))
        .users(toValue(params2))
        .assessments(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.offerings>['users']>['assessments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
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
        .offerings(toValue(params))
        .users(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
) {
  return [
    'offerings',
    '/offerings/{offeringId}/users/{userEmail}/submissions/open-response',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.offerings>['users']>['submissions']['open-response']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .offerings(toValue(params))
        .users(toValue(params2))
        .submissions['open-response'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.offerings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.offerings>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponseQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .offerings(toValue(params))
          .users(toValue(params2))
          .submissions['open-response'].get({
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

export function getOrgQueryKey() {
  return ['org', '/org'] as const
}

export function getOrgQueryOptions(options?: Parameters<typeof client.org.get>[0]) {
  return {
    queryKey: getOrgQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.org.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrg<
  TData = Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.org.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.org.get>>, { error: null }>['data'],
          ReturnType<typeof getOrgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.org.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrgQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.org.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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

export function getUsersAllProgressQueryOptions(
  options?: Parameters<typeof client.users.all.progress.get>[0],
) {
  return {
    queryKey: getUsersAllProgressQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.all.progress.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.all.progress.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.all.progress.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersAllProgressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.all.progress.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersAllProgressQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.all.progress.get({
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

export function getUsersUserEmailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userEmail}', toValue(params)] as const
}

export function getUsersUserEmailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserEmailQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserEmail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserEmailQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchUsersUserEmailMutationKey() {
  return ['users', '/users/{userEmail}', 'PATCH'] as const
}

export function getPatchUsersUserEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserEmail<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersUserEmailBadgesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userEmail}/badges', toValue(params)] as const
}

export function getUsersUserEmailBadgesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['badges']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserEmailBadgesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .badges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['badges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserEmailBadgesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserEmailBadgesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .badges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client
        .users(toValue(params))
        ['invite-email'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersUserEmailOfferingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userEmail}/offerings', toValue(params)] as const
}

export function getUsersUserEmailOfferingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['offerings']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserEmailOfferingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .offerings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['offerings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserEmailOfferingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserEmailOfferingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .offerings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).offerings.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['offerings']>[0]>,
) {
  return [
    'users',
    '/users/{userEmail}/offerings/{offeringId}/progress',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getUsersUserEmailOfferingsOfferingIdProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['offerings']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUsersUserEmailOfferingsOfferingIdProgressQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .offerings(toValue(params2))
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['offerings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.users>['offerings']>['progress']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserEmailOfferingsOfferingIdProgressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUsersUserEmailOfferingsOfferingIdProgressQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .offerings(toValue(params2))
          .progress.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['permissions']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .permissions(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['permissions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersUserEmailProgressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userEmail}/progress', toValue(params)] as const
}

export function getUsersUserEmailProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['progress']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserEmailProgressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['progress']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserEmailProgressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersUserEmailProgressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .progress.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).suspend.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).transfer.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
