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

export function getNotesKey() {
  return ['notes'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getNotesQueryKey(options: Parameters<typeof client.notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notes', '/notes', keyArgs] as const
}

export function getNotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notes.get>>['error'], null>,
>(options: Parameters<typeof client.notes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotesQueryKey>
  >({
    queryKey: getNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotes<
  TData = Extract<Awaited<ReturnType<typeof client.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotes<
  TData = Extract<Awaited<ReturnType<typeof client.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNotesMutationKey() {
  return ['notes', '/notes', 'POST'] as const
}

export function getPostNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notes.post>[0]
      options: Parameters<typeof client.notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.notes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.notes.post>[0]
          options: Parameters<typeof client.notes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotesNoteIdQueryKey(
  params: Parameters<typeof client.notes>[0],
  options: Parameters<ReturnType<typeof client.notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notes', '/notes/{noteId}', params, keyArgs] as const
}

export function getNotesNoteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.notes>[0],
  options: Parameters<ReturnType<typeof client.notes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotesNoteIdQueryKey>
  >({
    queryKey: getNotesNoteIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotesNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.notes>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotesNoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNotesNoteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotesNoteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.notes>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotesNoteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNotesNoteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTasksQueryKey(options: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function getTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options: Parameters<typeof client.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksQueryKey>
  >({
    queryKey: getTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksMutationKey() {
  return ['tasks', '/tasks', 'POST'] as const
}

export function getPostTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tasks.post>[0]
      options: Parameters<typeof client.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tasks.post>[0]
          options: Parameters<typeof client.tasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskIdQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskId}', params] as const
}

export function getTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIdQueryKey>
  >({
    queryKey: getTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTasksTaskIdMutationKey() {
  return ['tasks', '/tasks/{taskId}', 'PUT'] as const
}

export function getPutTasksTaskIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
      options: Parameters<ReturnType<typeof client.tasks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksTaskId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['put']>[0]
          options: Parameters<ReturnType<typeof client.tasks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTasksTaskIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksTaskIdCommentsMutationKey() {
  return ['tasks', '/tasks/{taskId}/comments', 'POST'] as const
}

export function getPostTasksTaskIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['comments']['post']>[0]
      options: Parameters<ReturnType<typeof client.tasks>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['comments']['post']>[0]
          options: Parameters<ReturnType<typeof client.tasks>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskIdCommentsMutationOptions<TError, TOnMutateResult>(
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
