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

export function getTasksKey() {
  return ['tasks'] as const
}

export function getPostTasksV1ListsTasklistClearMutationKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/clear', 'POST'] as const
}

export function getPostTasksV1ListsTasklistClearMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksV1ListsTasklistClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1.lists(toValue(params)).clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksV1ListsTasklistClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[1]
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
  const mutationDefaults = getPostTasksV1ListsTasklistClearMutationOptions<TError, TOnMutateResult>(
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

export function getTasksV1ListsTasklistTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks', toValue(params), keyArgs] as const
}

export function getTasksV1ListsTasklistTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksV1ListsTasklistTasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tasks.v1
        .lists(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksV1ListsTasklistTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksV1ListsTasklistTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksV1ListsTasklistTasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tasks.v1
          .lists(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTasksV1ListsTasklistTasksMutationKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks', 'POST'] as const
}

export function getPostTasksV1ListsTasklistTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksV1ListsTasklistTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1.lists(toValue(params)).tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksV1ListsTasklistTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[1]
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
  const mutationDefaults = getPostTasksV1ListsTasklistTasksMutationOptions<TError, TOnMutateResult>(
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

export function getTasksV1ListsTasklistTasksTaskQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
) {
  return [
    'tasks',
    '/tasks/v1/lists/{tasklist}/tasks/{task}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTasksV1ListsTasklistTasksTaskQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksV1ListsTasklistTasksTaskQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tasks.v1
        .lists(toValue(params))
        .tasks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksV1ListsTasklistTasksTask<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksV1ListsTasklistTasksTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksV1ListsTasklistTasksTaskQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tasks.v1
          .lists(toValue(params))
          .tasks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTasksV1ListsTasklistTasksTaskMutationKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks/{task}', 'PUT'] as const
}

export function getPutTasksV1ListsTasklistTasksTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksV1ListsTasklistTasksTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1
        .lists(toValue(params))
        .tasks(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksV1ListsTasklistTasksTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']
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
  const mutationDefaults = getPutTasksV1ListsTasklistTasksTaskMutationOptions<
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

export function getDeleteTasksV1ListsTasklistTasksTaskMutationKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks/{task}', 'DELETE'] as const
}

export function getDeleteTasksV1ListsTasklistTasksTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksV1ListsTasklistTasksTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1
        .lists(toValue(params))
        .tasks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksV1ListsTasklistTasksTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']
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
  const mutationDefaults = getDeleteTasksV1ListsTasklistTasksTaskMutationOptions<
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

export function getPatchTasksV1ListsTasklistTasksTaskMutationKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks/{task}', 'PATCH'] as const
}

export function getPatchTasksV1ListsTasklistTasksTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTasksV1ListsTasklistTasksTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1
        .lists(toValue(params))
        .tasks(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTasksV1ListsTasklistTasksTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']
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
  const mutationDefaults = getPatchTasksV1ListsTasklistTasksTaskMutationOptions<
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

export function getPostTasksV1ListsTasklistTasksTaskMoveMutationKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks/{task}/move', 'POST'] as const
}

export function getPostTasksV1ListsTasklistTasksTaskMoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksV1ListsTasklistTasksTaskMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1
        .lists(toValue(params))
        .tasks(toValue(params2))
        .move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksV1ListsTasklistTasksTaskMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks.v1.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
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
  const mutationDefaults = getPostTasksV1ListsTasklistTasksTaskMoveMutationOptions<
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

export function getTasksV1UsersMeListsQueryKey(
  options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/v1/users/@me/lists', keyArgs] as const
}

export function getTasksV1UsersMeListsQueryOptions(
  options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['get']>[0],
) {
  return {
    queryKey: getTasksV1UsersMeListsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tasks.v1.users['@me'].lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTasksV1UsersMeLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksV1UsersMeListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTasksV1UsersMeListsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tasks.v1.users['@me'].lists.get({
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

export function getPostTasksV1UsersMeListsMutationKey() {
  return ['tasks', '/tasks/v1/users/@me/lists', 'POST'] as const
}

export function getPostTasksV1UsersMeListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[0]
      options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksV1UsersMeListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1.users['@me'].lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksV1UsersMeLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[0]
            options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[1]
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
  const mutationDefaults = getPostTasksV1UsersMeListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksV1UsersMeListsTasklistQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0]>,
) {
  return ['tasks', '/tasks/v1/users/@me/lists/{tasklist}', toValue(params)] as const
}

export function getTasksV1UsersMeListsTasklistQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0]>,
  options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksV1UsersMeListsTasklistQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tasks.v1.users['@me']
        .lists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksV1UsersMeListsTasklist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksV1UsersMeListsTasklistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksV1UsersMeListsTasklistQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tasks.v1.users['@me']
          .lists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTasksV1UsersMeListsTasklistMutationKey() {
  return ['tasks', '/tasks/v1/users/@me/lists/{tasklist}', 'PUT'] as const
}

export function getPutTasksV1UsersMeListsTasklistMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTasksV1UsersMeListsTasklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1.users['@me']
        .lists(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTasksV1UsersMeListsTasklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']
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
  const mutationDefaults = getPutTasksV1UsersMeListsTasklistMutationOptions<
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

export function getDeleteTasksV1UsersMeListsTasklistMutationKey() {
  return ['tasks', '/tasks/v1/users/@me/lists/{tasklist}', 'DELETE'] as const
}

export function getDeleteTasksV1UsersMeListsTasklistMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksV1UsersMeListsTasklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1.users['@me']
        .lists(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksV1UsersMeListsTasklist<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']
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
  const mutationDefaults = getDeleteTasksV1UsersMeListsTasklistMutationOptions<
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

export function getPatchTasksV1UsersMeListsTasklistMutationKey() {
  return ['tasks', '/tasks/v1/users/@me/lists/{tasklist}', 'PATCH'] as const
}

export function getPatchTasksV1UsersMeListsTasklistMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTasksV1UsersMeListsTasklistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.v1.users['@me']
        .lists(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTasksV1UsersMeListsTasklist<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']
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
  const mutationDefaults = getPatchTasksV1UsersMeListsTasklistMutationOptions<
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
