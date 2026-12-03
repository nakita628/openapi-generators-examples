import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createClasses<
  TData = Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.classes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.classes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getClassesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.classes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClassesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostClasses<
  TError = Exclude<Awaited<ReturnType<typeof client.classes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.classes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.classes.post>[0]
            options?: Parameters<typeof client.classes.post>[1]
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
    const mutationDefaults = getPostClassesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostClassesEnrollEnrollmentCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes.enroll>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes.enroll>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClassesEnrollEnrollmentCodeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createClassesClass<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassesClassQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClassesClassQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutClassesClass<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.classes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutClassesClassMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostClassesClassActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClassesClassActivateMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostClassesClassArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClassesClassArchiveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteClassesClassArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['archive']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteClassesClassArchiveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createClassesClassAssignments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.classes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClassesClassAssignmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.classes>['assignments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassesClassAssignmentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostClassesClassAssignments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.classes>['assignments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClassesClassAssignmentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostClassesClassAssignmentsAssignmentArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClassesClassAssignmentsAssignmentArchiveMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteClassesClassAssignmentsAssignmentArchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['archive']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteClassesClassAssignmentsAssignmentArchiveMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostClassesClassAssignmentsAssignmentCopy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.classes>['assignments']>['copy']['post']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClassesClassAssignmentsAssignmentCopyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createClassesClassAssignmentsAssignmentSubmissions<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassesClassAssignmentsAssignmentSubmissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutClassesClassAssignmentsAssignmentSubmissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutClassesClassAssignmentsAssignmentSubmissionsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createClassesClassAssignmentsAssignmentSubmissionsCsv<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['csv']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassesClassAssignmentsAssignmentSubmissionsCsvQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createClassesClassAssignmentsAssignmentSubmissionsExcel<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']['excel']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassesClassAssignmentsAssignmentSubmissionsExcelQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createClassesClassAssignmentsAssignmentSubmissionsSubmission<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassesClassAssignmentsAssignmentSubmissionsSubmissionQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutClassesClassAssignmentsAssignmentSubmissionsSubmission<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteClassesClassAssignmentsAssignmentSubmissionsSubmission<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createClassesClassAssignmentsAssignmentSubmissionsSubmissionComments<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['comments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostClassesClassAssignmentsAssignmentSubmissionsSubmissionComments<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
    >['comments']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsCommentMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['assignments']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.classes>['assignments']>['submissions']
      >['history']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistoryQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createClassesClassStudentsUserSubmissions<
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
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['students']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.classes>['students']>['submissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClassesClassStudentsUserSubmissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutClassesClassUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutClassesClassUsersUserMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteClassesClassUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.classes>[0],
  params2: () => Parameters<ReturnType<typeof client.classes>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.classes>['users']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.classes>['users']>['delete']
            >[1]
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
    const mutationDefaults = getDeleteClassesClassUsersUserMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.collections.post>[0]
            options?: Parameters<typeof client.collections.post>[1]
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
    const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCollectionsCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutCollectionsCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCollectionsCollectionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCollectionsCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCollectionsCollectionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCollectionsCollectionScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['scores']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCollectionsCollectionScoresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['scores']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCollectionsCollectionScoresQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutCollectionsCollectionScoresScore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['scores']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCollectionsCollectionScoresScoreMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCollectionsCollectionScoresScore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['scores']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  params2: () => Parameters<ReturnType<typeof client.collections>['scores']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCollectionsCollectionScoresScoreMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostCollectionsCollectionUntrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['untrash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.collections>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollectionsCollectionUntrashMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createGroupsGroup<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsGroupQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createGroupsGroupScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['scores']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupScoresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['scores']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsGroupScoresQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createGroupsGroupUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.groups>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGroupsGroupUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGroupsGroupUsersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOrganizationsInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.invitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.invitations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.organizations.invitations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsInvitationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.invitations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganizationsInvitationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostOrganizationsInvitations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.invitations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganizationsInvitationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOrganizationsInvitationsInvitation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations.invitations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrganizationsInvitationsInvitationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganizationsLtiCredentials<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.organizations.lti.credentials.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsLtiCredentialsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.lti.credentials.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganizationsLtiCredentialsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostOrganizationsLtiCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organizations.lti.credentials.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganizationsLtiCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOrganizationsLtiCredentialsCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.lti.credentials>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations.lti.credentials>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations.lti.credentials>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organizations.lti.credentials>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations.lti.credentials>['delete']
            >[1]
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
    const mutationDefaults = getDeleteOrganizationsLtiCredentialsCredentialsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganizationsUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.organizations.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganizationsUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostOrganizationsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganizationsUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createOrganizationsUsersCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.organizations.users.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.users.count.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.organizations.users.count.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOrganizationsUsersCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.users.count.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganizationsUsersCountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutOrganizationsUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutOrganizationsUsersUserMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteOrganizationsUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.organizations.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteOrganizationsUsersUserMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostScores<
  TError = Exclude<Awaited<ReturnType<typeof client.scores.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scores.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scores.post>[0]
            options?: Parameters<typeof client.scores.post>[1]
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
    const mutationDefaults = getPostScoresMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createScoresScore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scores>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScoresScoreQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutScoresScore<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutScoresScoreMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteScoresScore<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scores>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteScoresScoreMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createScoresScoreCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreCollaboratorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['collaborators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScoresScoreCollaboratorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostScoresScoreCollaborators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['collaborators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScoresScoreCollaboratorsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createScoresScoreCollaboratorsCollaborator<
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
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreCollaboratorsCollaboratorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['collaborators']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScoresScoreCollaboratorsCollaboratorQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteScoresScoreCollaboratorsCollaborator<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['collaborators']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['collaborators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteScoresScoreCollaboratorsCollaboratorMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createScoresScoreComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreCommentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['comments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScoresScoreCommentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostScoresScoreComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScoresScoreCommentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutScoresScoreCommentsComment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutScoresScoreCommentsCommentMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteScoresScoreCommentsComment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteScoresScoreCommentsCommentMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutScoresScoreCommentsCommentResolved<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['put']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutScoresScoreCommentsCommentResolvedMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteScoresScoreCommentsCommentResolved<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['comments']>['resolved']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['comments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteScoresScoreCommentsCommentResolvedMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostScoresScoreFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScoresScoreForkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createScoresScoreRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreRevisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['revisions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScoresScoreRevisionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostScoresScoreRevisions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['revisions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScoresScoreRevisionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createScoresScoreRevisionsRevision<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreRevisionsRevisionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScoresScoreRevisionsRevisionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createScoresScoreRevisionsRevisionFormat<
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
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['revisions']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.scores>['revisions']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreRevisionsRevisionFormatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.scores>['revisions']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScoresScoreRevisionsRevisionFormatQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createScoresScoreSubmissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scores>['submissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreSubmissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['submissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScoresScoreSubmissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createScoresScoreTracks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreTracksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scores>['tracks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getScoresScoreTracksQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostScoresScoreTracks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['tracks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScoresScoreTracksMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createScoresScoreTracksTrack<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getScoresScoreTracksTrackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getScoresScoreTracksTrackQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutScoresScoreTracksTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutScoresScoreTracksTrackMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteScoresScoreTracksTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  params2: () => Parameters<ReturnType<typeof client.scores>['tracks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scores>['tracks']>['delete']
            >[1]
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
    const mutationDefaults = getDeleteScoresScoreTracksTrackMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostScoresScoreUntrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scores>['untrash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.scores>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScoresScoreUntrashMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersUserLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['likes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserLikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['likes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserLikesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersUserScores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['scores']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersUserScoresQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['scores']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersUserScoresQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
