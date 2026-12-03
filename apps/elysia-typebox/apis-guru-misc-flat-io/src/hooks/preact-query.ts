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

export function getClassesKey() {
  return ['classes'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getScoresKey() {
  return ['scores'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getClassesQueryKey(options?: Parameters<typeof client.classes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['classes', '/classes', keyArgs] as const
}

export function getClassesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classes.get>>['error'], null>,
>(options?: Parameters<typeof client.classes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClassesQueryKey>
  >({
    queryKey: getClassesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.classes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClasses<
  TData = Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClassesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClasses<
  TData = Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClassesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClassesMutationKey() {
  return ['classes', '/classes', 'POST'] as const
}

export function getPostClassesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.classes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.classes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.classes.post>[0]
      options?: Parameters<typeof client.classes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClasses<
  TError = Exclude<Awaited<ReturnType<typeof client.classes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.classes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.classes.post>[0]
          options?: Parameters<typeof client.classes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClassesEnrollEnrollmentCodeMutationKey() {
  return ['classes', '/classes/enroll/{enrollmentCode}', 'POST'] as const
}

export function getPostClassesEnrollEnrollmentCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes.enroll>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classes.enroll>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classes.enroll>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[0]
      options?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassesEnrollEnrollmentCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classes.enroll(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassesEnrollEnrollmentCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes.enroll>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes.enroll>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes.enroll>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[0]
          options?: Parameters<ReturnType<typeof client.classes.enroll>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassesEnrollEnrollmentCodeMutationOptions<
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

export function getClassesClassQueryKey(params: Parameters<typeof client.classes>[0]) {
  return ['classes', '/classes/{class}', params] as const
}

export function getClassesClassQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.classes>[0],
  options?: Parameters<ReturnType<typeof client.classes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClassesClassQueryKey>
  >({
    queryKey: getClassesClassQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassesClass<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClassesClassQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClassesClass<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClassesClassQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutClassesClassMutationKey() {
  return ['classes', '/classes/{class}', 'PUT'] as const
}

export function getPutClassesClassMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classes>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.classes>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.classes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.classes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClassesClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClassesClass<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.classes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.classes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClassesClassMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClassesClassActivateMutationKey() {
  return ['classes', '/classes/{class}/activate', 'POST'] as const
}

export function getPostClassesClassActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classes>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassesClassActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classes(params).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassesClassActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes>['activate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.classes>['activate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassesClassActivateMutationOptions<TError, TOnMutateResult>(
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

export function getPostClassesClassArchiveMutationKey() {
  return ['classes', '/classes/{class}/archive', 'POST'] as const
}

export function getPostClassesClassArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassesClassArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classes(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassesClassArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.classes>['archive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassesClassArchiveMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteClassesClassArchiveMutationKey() {
  return ['classes', '/classes/{class}/archive', 'DELETE'] as const
}

export function getDeleteClassesClassArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClassesClassArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classes(params).archive.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClassesClassArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.classes>['archive']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClassesClassArchiveMutationOptions<TError, TOnMutateResult>(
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

export function getClassesClassAssignmentsQueryKey(params: Parameters<typeof client.classes>[0]) {
  return ['classes', '/classes/{class}/assignments', params] as const
}

export function getClassesClassAssignmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  options?: Parameters<ReturnType<typeof client.classes>['assignments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassesClassAssignmentsQueryKey>
  >({
    queryKey: getClassesClassAssignmentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classes(params)
        .assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassesClassAssignments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classes>['assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassesClassAssignmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassesClassAssignments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classes>['assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassesClassAssignmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostClassesClassAssignmentsMutationKey() {
  return ['classes', '/classes/{class}/assignments', 'POST'] as const
}

export function getPostClassesClassAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.classes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassesClassAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classes(params).assignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassesClassAssignments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.classes>['assignments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassesClassAssignmentsMutationOptions<TError, TOnMutateResult>(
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

export function getPostClassesClassAssignmentsAssignmentArchiveMutationKey() {
  return ['classes', '/classes/{class}/assignments/{assignment}/archive', 'POST'] as const
}

export function getPostClassesClassAssignmentsAssignmentArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassesClassAssignmentsAssignmentArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassesClassAssignmentsAssignmentArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']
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
  const mutationDefaults = getPostClassesClassAssignmentsAssignmentArchiveMutationOptions<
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

export function getDeleteClassesClassAssignmentsAssignmentArchiveMutationKey() {
  return ['classes', '/classes/{class}/assignments/{assignment}/archive', 'DELETE'] as const
}

export function getDeleteClassesClassAssignmentsAssignmentArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClassesClassAssignmentsAssignmentArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .archive.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClassesClassAssignmentsAssignmentArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']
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
  const mutationDefaults = getDeleteClassesClassAssignmentsAssignmentArchiveMutationOptions<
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

export function getPostClassesClassAssignmentsAssignmentCopyMutationKey() {
  return ['classes', '/classes/{class}/assignments/{assignment}/copy', 'POST'] as const
}

export function getPostClassesClassAssignmentsAssignmentCopyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassesClassAssignmentsAssignmentCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassesClassAssignmentsAssignmentCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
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
  const mutationDefaults = getPostClassesClassAssignmentsAssignmentCopyMutationOptions<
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

export function getClassesClassAssignmentsAssignmentSubmissionsQueryKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions',
    params,
    params2,
  ] as const
}

export function getClassesClassAssignmentsAssignmentSubmissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsQueryKey>
  >({
    queryKey: getClassesClassAssignmentsAssignmentSubmissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassesClassAssignmentsAssignmentSubmissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassesClassAssignmentsAssignmentSubmissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutClassesClassAssignmentsAssignmentSubmissionsMutationKey() {
  return ['classes', '/classes/{class}/assignments/{assignment}/submissions', 'PUT'] as const
}

export function getPutClassesClassAssignmentsAssignmentSubmissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClassesClassAssignmentsAssignmentSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClassesClassAssignmentsAssignmentSubmissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']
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
  const mutationDefaults = getPutClassesClassAssignmentsAssignmentSubmissionsMutationOptions<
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

export function getClassesClassAssignmentsAssignmentSubmissionsCsvQueryKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/csv',
    params,
    params2,
  ] as const
}

export function getClassesClassAssignmentsAssignmentSubmissionsCsvQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsCsvQueryKey>
  >({
    queryKey: getClassesClassAssignmentsAssignmentSubmissionsCsvQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions.csv.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassesClassAssignmentsAssignmentSubmissionsCsv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.classes>['assignments']
              >['submissions']['csv']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsCsvQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassesClassAssignmentsAssignmentSubmissionsCsv<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.classes>['assignments']
              >['submissions']['csv']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsCsvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsCsvQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassesClassAssignmentsAssignmentSubmissionsExcelQueryKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/excel',
    params,
    params2,
  ] as const
}

export function getClassesClassAssignmentsAssignmentSubmissionsExcelQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.classes>['assignments']
          >['submissions']['excel']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsExcelQueryKey>
  >({
    queryKey: getClassesClassAssignmentsAssignmentSubmissionsExcelQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions.excel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassesClassAssignmentsAssignmentSubmissionsExcel<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.classes>['assignments']
              >['submissions']['excel']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsExcelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsExcelQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassesClassAssignmentsAssignmentSubmissionsExcel<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.classes>['assignments']
              >['submissions']['excel']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsExcelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsExcelQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassesClassAssignmentsAssignmentSubmissionsSubmissionQueryKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}',
    params,
    params2,
    params3,
  ] as const
}

export function getClassesClassAssignmentsAssignmentSubmissionsSubmissionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionQueryKey>
  >({
    queryKey: getClassesClassAssignmentsAssignmentSubmissionsSubmissionQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassesClassAssignmentsAssignmentSubmissionsSubmission<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsSubmissionQueryOptions<TData, TError>(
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

export function useSuspenseClassesClassAssignmentsAssignmentSubmissionsSubmission<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsSubmissionQueryOptions<TData, TError>(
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

export function getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}',
    'PUT',
  ] as const
}

export function getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClassesClassAssignmentsAssignmentSubmissionsSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['put']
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
    getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationOptions<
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

export function getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}',
    'DELETE',
  ] as const
}

export function getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClassesClassAssignmentsAssignmentSubmissionsSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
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
    getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationOptions<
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

export function getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
    params,
    params2,
    params3,
  ] as const
}

export function getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['comments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryKey>
  >({
    queryKey: getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions(params3)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassesClassAssignmentsAssignmentSubmissionsSubmissionComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassesClassAssignmentsAssignmentSubmissionsSubmissionComments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsMutationKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
    'POST',
  ] as const
}

export function getPostClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions(params3)
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassesClassAssignmentsAssignmentSubmissionsSubmissionComments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['comments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']['post']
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
    getPostClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsMutationOptions<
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

export function getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments/{comment}',
    'PUT',
  ] as const
}

export function getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions(params3)
        .comments(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['comments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
                >['comments']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']
            >['put']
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
    getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationKey() {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments/{comment}',
    'DELETE',
  ] as const
}

export function getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['comments']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
            >['comments']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions(params3)
        .comments(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['comments']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['comments']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
                >['comments']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['comments']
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
    getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
) {
  return [
    'classes',
    '/classes/{class}/assignments/{assignment}/submissions/{submission}/history',
    params,
    params2,
    params3,
  ] as const
}

export function getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
          >['history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryKey>
  >({
    queryKey: getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classes(params)
        .assignments(params2)
        .submissions(params3)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
              >['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getClassesClassStudentsUserSubmissionsQueryKey(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['students']>[0],
) {
  return ['classes', '/classes/{class}/students/{user}/submissions', params, params2] as const
}

export function getClassesClassStudentsUserSubmissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['students']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClassesClassStudentsUserSubmissionsQueryKey>
  >({
    queryKey: getClassesClassStudentsUserSubmissionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .classes(params)
        .students(params2)
        .submissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClassesClassStudentsUserSubmissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['students']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassStudentsUserSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClassesClassStudentsUserSubmissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClassesClassStudentsUserSubmissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['students']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClassesClassStudentsUserSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClassesClassStudentsUserSubmissionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutClassesClassUsersUserMutationKey() {
  return ['classes', '/classes/{class}/users/{user}', 'PUT'] as const
}

export function getPutClassesClassUsersUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClassesClassUsersUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classes(params).users(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClassesClassUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClassesClassUsersUserMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteClassesClassUsersUserMutationKey() {
  return ['classes', '/classes/{class}/users/{user}', 'DELETE'] as const
}

export function getDeleteClassesClassUsersUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClassesClassUsersUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classes(params).users(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClassesClassUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.classes>[0],
  params2: Parameters<ReturnType<typeof client.classes>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClassesClassUsersUserMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getCollectionsQueryKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCollectionsMutationKey() {
  return ['collections', '/collections', 'POST'] as const
}

export function getPostCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.post>[0]
      options?: Parameters<typeof client.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.collections.post>[0]
          options?: Parameters<typeof client.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCollectionsCollectionQueryKey(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collection}', params, keyArgs] as const
}

export function getCollectionsCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionQueryKey>
  >({
    queryKey: getCollectionsCollectionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCollectionsCollectionMutationKey() {
  return ['collections', '/collections/{collection}', 'PUT'] as const
}

export function getPutCollectionsCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCollectionsCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCollectionsCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.collections>['put']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCollectionsCollectionMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteCollectionsCollectionMutationKey() {
  return ['collections', '/collections/{collection}', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollectionsCollectionMutationOptions<TError, TOnMutateResult>(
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

export function getCollectionsCollectionScoresQueryKey(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['scores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collection}/scores', params, keyArgs] as const
}

export function getCollectionsCollectionScoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['scores']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionScoresQueryKey>
  >({
    queryKey: getCollectionsCollectionScoresQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .scores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionScoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['scores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionScoresQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionScoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['scores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionScoresQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCollectionsCollectionScoresScoreMutationKey() {
  return ['collections', '/collections/{collection}/scores/{score}', 'PUT'] as const
}

export function getPutCollectionsCollectionScoresScoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['scores']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCollectionsCollectionScoresScoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).scores(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCollectionsCollectionScoresScore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['scores']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['scores']>['put']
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
  const mutationDefaults = getPutCollectionsCollectionScoresScoreMutationOptions<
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

export function getDeleteCollectionsCollectionScoresScoreMutationKey() {
  return ['collections', '/collections/{collection}/scores/{score}', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionScoresScoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['scores']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionScoresScoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).scores(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionScoresScore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['scores']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['scores']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.collections>['scores']>['delete']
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
  const mutationDefaults = getDeleteCollectionsCollectionScoresScoreMutationOptions<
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

export function getPostCollectionsCollectionUntrashMutationKey() {
  return ['collections', '/collections/{collection}/untrash', 'POST'] as const
}

export function getPostCollectionsCollectionUntrashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['untrash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['untrash']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionUntrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).untrash.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionUntrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['untrash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['untrash']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['untrash']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsCollectionUntrashMutationOptions<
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

export function getGroupsGroupQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{group}', params] as const
}

export function getGroupsGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupQueryKey>
  >({
    queryKey: getGroupsGroupQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsGroupQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsGroupQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsGroupScoresQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['scores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group}/scores', params, keyArgs] as const
}

export function getGroupsGroupScoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['scores']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupScoresQueryKey>
  >({
    queryKey: getGroupsGroupScoresQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .scores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupScoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['scores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsGroupScoresQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsGroupScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupScoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['scores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsGroupScoresQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsGroupUsersQueryKey(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['groups', '/groups/{group}/users', params, keyArgs] as const
}

export function getGroupsGroupUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupUsersQueryKey>
  >({
    queryKey: getGroupsGroupUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsGroupUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsGroupUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsGroupUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQueryKey(options?: Parameters<typeof client.me.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['me', '/me', keyArgs] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganizationsInvitationsQueryKey(
  options?: Parameters<typeof client.organizations.invitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/invitations', keyArgs] as const
}

export function getOrganizationsInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.invitations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsInvitationsQueryKey>
  >({
    queryKey: getOrganizationsInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.invitations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationsInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.invitations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationsInvitationsMutationKey() {
  return ['organizations', '/organizations/invitations', 'POST'] as const
}

export function getPostOrganizationsInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.invitations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.organizations.invitations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.organizations.invitations.post>[0]
      options?: Parameters<typeof client.organizations.invitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsInvitations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.invitations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.invitations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organizations.invitations.post>[0]
          options?: Parameters<typeof client.organizations.invitations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsInvitationsInvitationMutationKey() {
  return ['organizations', '/organizations/invitations/{invitation}', 'DELETE'] as const
}

export function getDeleteOrganizationsInvitationsInvitationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsInvitationsInvitationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.invitations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsInvitationsInvitation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organizations.invitations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsInvitationsInvitationMutationOptions<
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

export function getOrganizationsLtiCredentialsQueryKey() {
  return ['organizations', '/organizations/lti/credentials'] as const
}

export function getOrganizationsLtiCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.organizations.lti.credentials.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsLtiCredentialsQueryKey>
  >({
    queryKey: getOrganizationsLtiCredentialsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.lti.credentials.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsLtiCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsLtiCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.lti.credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsLtiCredentialsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsLtiCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsLtiCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.lti.credentials.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsLtiCredentialsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsLtiCredentialsMutationKey() {
  return ['organizations', '/organizations/lti/credentials', 'POST'] as const
}

export function getPostOrganizationsLtiCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.organizations.lti.credentials.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.organizations.lti.credentials.post>[0]
      options?: Parameters<typeof client.organizations.lti.credentials.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsLtiCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.lti.credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsLtiCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.lti.credentials.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organizations.lti.credentials.post>[0]
          options?: Parameters<typeof client.organizations.lti.credentials.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsLtiCredentialsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsLtiCredentialsCredentialsMutationKey() {
  return ['organizations', '/organizations/lti/credentials/{credentials}', 'DELETE'] as const
}

export function getDeleteOrganizationsLtiCredentialsCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.lti.credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations.lti.credentials>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations.lti.credentials>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsLtiCredentialsCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.lti
        .credentials(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsLtiCredentialsCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.lti.credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations.lti.credentials>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations.lti.credentials>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsLtiCredentialsCredentialsMutationOptions<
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

export function getOrganizationsUsersQueryKey(
  options?: Parameters<typeof client.organizations.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/users', keyArgs] as const
}

export function getOrganizationsUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsUsersQueryKey>
  >({
    queryKey: getOrganizationsUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationsUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationsUsersMutationKey() {
  return ['organizations', '/organizations/users', 'POST'] as const
}

export function getPostOrganizationsUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organizations.users.post>[0]
      options?: Parameters<typeof client.organizations.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.users.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organizations.users.post>[0]
          options?: Parameters<typeof client.organizations.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsUsersCountQueryKey(
  options?: Parameters<typeof client.organizations.users.count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/users/count', keyArgs] as const
}

export function getOrganizationsUsersCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.users.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.count.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.users.count.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organizations.users.count.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsUsersCountQueryKey>
  >({
    queryKey: getOrganizationsUsersCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.users.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsUsersCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.users.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.users.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsUsersCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.users.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsUsersCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationsUsersCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.users.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organizations.users.count.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsUsersCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.users.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsUsersCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutOrganizationsUsersUserMutationKey() {
  return ['organizations', '/organizations/users/{user}', 'PUT'] as const
}

export function getPutOrganizationsUsersUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsUsersUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.organizations.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsUsersUserMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOrganizationsUsersUserMutationKey() {
  return ['organizations', '/organizations/users/{user}', 'DELETE'] as const
}

export function getDeleteOrganizationsUsersUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsUsersUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organizations.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsUsersUserMutationOptions<TError, TOnMutateResult>(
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

export function getPostScoresMutationKey() {
  return ['scores', '/scores', 'POST'] as const
}

export function getPostScoresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scores.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scores.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scores.post>[0]
      options?: Parameters<typeof client.scores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScores<
  TError = Exclude<Awaited<ReturnType<typeof client.scores.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scores.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scores.post>[0]
          options?: Parameters<typeof client.scores.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScoresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScoresScoreQueryKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}', params, keyArgs] as const
}

export function getScoresScoreQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreQueryKey>
  >({
    queryKey: getScoresScoreQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScoresScoreQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScoresScore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScoresScoreQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutScoresScoreMutationKey() {
  return ['scores', '/scores/{score}', 'PUT'] as const
}

export function getPutScoresScoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scores>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scores>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scores>['put']>[0]
      options?: Parameters<ReturnType<typeof client.scores>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScoresScoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScoresScore<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scores>['put']>[0]
          options?: Parameters<ReturnType<typeof client.scores>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutScoresScoreMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteScoresScoreMutationKey() {
  return ['scores', '/scores/{score}', 'DELETE'] as const
}

export function getDeleteScoresScoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scores>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scores>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScoresScoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScoresScore<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scores>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.scores>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScoresScoreMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScoresScoreCollaboratorsQueryKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['collaborators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/collaborators', params, keyArgs] as const
}

export function getScoresScoreCollaboratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['collaborators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreCollaboratorsQueryKey>
  >({
    queryKey: getScoresScoreCollaboratorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .collaborators.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScoreCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreCollaboratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['collaborators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScoresScoreCollaboratorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScoresScoreCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreCollaboratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['collaborators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScoresScoreCollaboratorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostScoresScoreCollaboratorsMutationKey() {
  return ['scores', '/scores/{score}/collaborators', 'POST'] as const
}

export function getPostScoresScoreCollaboratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScoresScoreCollaboratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).collaborators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScoresScoreCollaborators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scores>['collaborators']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScoresScoreCollaboratorsMutationOptions<TError, TOnMutateResult>(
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

export function getScoresScoreCollaboratorsCollaboratorQueryKey(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'scores',
    '/scores/{score}/collaborators/{collaborator}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getScoresScoreCollaboratorsCollaboratorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreCollaboratorsCollaboratorQueryKey>
  >({
    queryKey: getScoresScoreCollaboratorsCollaboratorQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .collaborators(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScoreCollaboratorsCollaborator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreCollaboratorsCollaboratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScoresScoreCollaboratorsCollaboratorQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScoresScoreCollaboratorsCollaborator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreCollaboratorsCollaboratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScoresScoreCollaboratorsCollaboratorQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteScoresScoreCollaboratorsCollaboratorMutationKey() {
  return ['scores', '/scores/{score}/collaborators/{collaborator}', 'DELETE'] as const
}

export function getDeleteScoresScoreCollaboratorsCollaboratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScoresScoreCollaboratorsCollaboratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .scores(params)
        .collaborators(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScoresScoreCollaboratorsCollaborator<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']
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
  const mutationDefaults = getDeleteScoresScoreCollaboratorsCollaboratorMutationOptions<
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

export function getScoresScoreCommentsQueryKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/comments', params, keyArgs] as const
}

export function getScoresScoreCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreCommentsQueryKey>
  >({
    queryKey: getScoresScoreCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScoreComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScoresScoreCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScoresScoreComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScoresScoreCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostScoresScoreCommentsMutationKey() {
  return ['scores', '/scores/{score}/comments', 'POST'] as const
}

export function getPostScoresScoreCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scores>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scores>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScoresScoreCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScoresScoreComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scores>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scores>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScoresScoreCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getPutScoresScoreCommentsCommentMutationKey() {
  return ['scores', '/scores/{score}/comments/{comment}', 'PUT'] as const
}

export function getPutScoresScoreCommentsCommentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScoresScoreCommentsCommentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).comments(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScoresScoreCommentsComment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutScoresScoreCommentsCommentMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteScoresScoreCommentsCommentMutationKey() {
  return ['scores', '/scores/{score}/comments/{comment}', 'DELETE'] as const
}

export function getDeleteScoresScoreCommentsCommentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScoresScoreCommentsCommentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).comments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScoresScoreCommentsComment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.scores>['comments']>['delete']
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
  const mutationDefaults = getDeleteScoresScoreCommentsCommentMutationOptions<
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

export function getPutScoresScoreCommentsCommentResolvedMutationKey() {
  return ['scores', '/scores/{score}/comments/{comment}/resolved', 'PUT'] as const
}

export function getPutScoresScoreCommentsCommentResolvedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScoresScoreCommentsCommentResolvedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .scores(params)
        .comments(params2)
        .resolved.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScoresScoreCommentsCommentResolved<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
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
  const mutationDefaults = getPutScoresScoreCommentsCommentResolvedMutationOptions<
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

export function getDeleteScoresScoreCommentsCommentResolvedMutationKey() {
  return ['scores', '/scores/{score}/comments/{comment}/resolved', 'DELETE'] as const
}

export function getDeleteScoresScoreCommentsCommentResolvedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScoresScoreCommentsCommentResolvedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .scores(params)
        .comments(params2)
        .resolved.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScoresScoreCommentsCommentResolved<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']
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
  const mutationDefaults = getDeleteScoresScoreCommentsCommentResolvedMutationOptions<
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

export function getPostScoresScoreForkMutationKey() {
  return ['scores', '/scores/{score}/fork', 'POST'] as const
}

export function getPostScoresScoreForkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['fork']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scores>['fork']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scores>['fork']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScoresScoreForkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).fork.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScoresScoreFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['fork']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scores>['fork']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scores>['fork']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScoresScoreForkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScoresScoreRevisionsQueryKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['revisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/revisions', params, keyArgs] as const
}

export function getScoresScoreRevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['revisions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreRevisionsQueryKey>
  >({
    queryKey: getScoresScoreRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScoreRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScoresScoreRevisionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScoresScoreRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScoresScoreRevisionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostScoresScoreRevisionsMutationKey() {
  return ['scores', '/scores/{score}/revisions', 'POST'] as const
}

export function getPostScoresScoreRevisionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScoresScoreRevisionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).revisions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScoresScoreRevisions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scores>['revisions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScoresScoreRevisionsMutationOptions<TError, TOnMutateResult>(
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

export function getScoresScoreRevisionsRevisionQueryKey(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
) {
  return ['scores', '/scores/{score}/revisions/{revision}', params, params2] as const
}

export function getScoresScoreRevisionsRevisionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreRevisionsRevisionQueryKey>
  >({
    queryKey: getScoresScoreRevisionsRevisionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScoreRevisionsRevision<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreRevisionsRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScoresScoreRevisionsRevisionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScoresScoreRevisionsRevision<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreRevisionsRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScoresScoreRevisionsRevisionQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScoresScoreRevisionsRevisionFormatQueryKey(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'scores',
    '/scores/{score}/revisions/{revision}/{format}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getScoresScoreRevisionsRevisionFormatQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreRevisionsRevisionFormatQueryKey>
  >({
    queryKey: getScoresScoreRevisionsRevisionFormatQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .revisions(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScoreRevisionsRevisionFormat<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreRevisionsRevisionFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScoresScoreRevisionsRevisionFormatQueryOptions<TData, TError>(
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

export function useSuspenseScoresScoreRevisionsRevisionFormat<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreRevisionsRevisionFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScoresScoreRevisionsRevisionFormatQueryOptions<TData, TError>(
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

export function getScoresScoreSubmissionsQueryKey(params: Parameters<typeof client.scores>[0]) {
  return ['scores', '/scores/{score}/submissions', params] as const
}

export function getScoresScoreSubmissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['submissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreSubmissionsQueryKey>
  >({
    queryKey: getScoresScoreSubmissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .submissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScoreSubmissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['submissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScoresScoreSubmissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScoresScoreSubmissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['submissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScoresScoreSubmissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScoresScoreTracksQueryKey(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['tracks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/tracks', params, keyArgs] as const
}

export function getScoresScoreTracksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: Parameters<ReturnType<typeof client.scores>['tracks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreTracksQueryKey>
  >({
    queryKey: getScoresScoreTracksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .tracks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScoreTracks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['tracks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScoresScoreTracksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScoresScoreTracks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['tracks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScoresScoreTracksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostScoresScoreTracksMutationKey() {
  return ['scores', '/scores/{score}/tracks', 'POST'] as const
}

export function getPostScoresScoreTracksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScoresScoreTracksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).tracks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScoresScoreTracks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scores>['tracks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScoresScoreTracksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScoresScoreTracksTrackQueryKey(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scores', '/scores/{score}/tracks/{track}', params, params2, keyArgs] as const
}

export function getScoresScoreTracksTrackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScoresScoreTracksTrackQueryKey>
  >({
    queryKey: getScoresScoreTracksTrackQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scores(params)
        .tracks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScoresScoreTracksTrack<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreTracksTrackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScoresScoreTracksTrackQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScoresScoreTracksTrack<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScoresScoreTracksTrackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScoresScoreTracksTrackQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutScoresScoreTracksTrackMutationKey() {
  return ['scores', '/scores/{score}/tracks/{track}', 'PUT'] as const
}

export function getPutScoresScoreTracksTrackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScoresScoreTracksTrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).tracks(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScoresScoreTracksTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutScoresScoreTracksTrackMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteScoresScoreTracksTrackMutationKey() {
  return ['scores', '/scores/{score}/tracks/{track}', 'DELETE'] as const
}

export function getDeleteScoresScoreTracksTrackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScoresScoreTracksTrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).tracks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScoresScoreTracksTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  params2: Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScoresScoreTracksTrackMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostScoresScoreUntrashMutationKey() {
  return ['scores', '/scores/{score}/untrash', 'POST'] as const
}

export function getPostScoresScoreUntrashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['untrash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scores>['untrash']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScoresScoreUntrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scores(params).untrash.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScoresScoreUntrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['untrash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scores>['untrash']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scores>['untrash']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScoresScoreUntrashMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{user}', params] as const
}

export function getUsersUserQueryOptions<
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
    ReturnType<typeof getUsersUserQueryKey>
  >({
    queryKey: getUsersUserQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUser<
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
        ReturnType<typeof getUsersUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUser<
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
        ReturnType<typeof getUsersUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserLikesQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user}/likes', params, keyArgs] as const
}

export function getUsersUserLikesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserLikesQueryKey>
  >({
    queryKey: getUsersUserLikesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserLikesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserLikesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserLikesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserLikesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersUserScoresQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['scores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{user}/scores', params, keyArgs] as const
}

export function getUsersUserScoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['scores']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserScoresQueryKey>
  >({
    queryKey: getUsersUserScoresQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .scores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserScoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['scores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserScoresQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserScoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['scores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserScoresQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
