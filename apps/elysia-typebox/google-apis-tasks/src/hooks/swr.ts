import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTasksKey() {
  return ['tasks'] as const
}

export function getPostTasksV1ListsTasklistClearKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/clear', 'POST'] as const
}

export function usePostTasksV1ListsTasklistClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksV1ListsTasklistClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['clear']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1
          .lists(params)
          .clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksV1ListsTasklistTasksKey(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks', params, keyArgs] as const
}

export function useGetTasksV1ListsTasklistTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksV1ListsTasklistTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.v1.lists(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksV1ListsTasklistTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksV1ListsTasklistTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.v1.lists(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksV1ListsTasklistTasksKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks', 'POST'] as const
}

export function usePostTasksV1ListsTasklistTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksV1ListsTasklistTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1
          .lists(params)
          .tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksV1ListsTasklistTasksTaskKey(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  params2: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0],
) {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks/{task}', params, params2] as const
}

export function useGetTasksV1ListsTasklistTasksTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  params2: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksV1ListsTasklistTasksTaskKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.v1
          .lists(params)
          .tasks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksV1ListsTasklistTasksTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  params2: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksV1ListsTasklistTasksTaskKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.v1
          .lists(params)
          .tasks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTasksV1ListsTasklistTasksTaskKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks/{task}', 'PUT'] as const
}

export function usePutTasksV1ListsTasklistTasksTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  params2: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksV1ListsTasklistTasksTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1
          .lists(params)
          .tasks(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTasksV1ListsTasklistTasksTaskKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks/{task}', 'DELETE'] as const
}

export function useDeleteTasksV1ListsTasklistTasksTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  params2: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksV1ListsTasklistTasksTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1
          .lists(params)
          .tasks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTasksV1ListsTasklistTasksTaskKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks/{task}', 'PATCH'] as const
}

export function usePatchTasksV1ListsTasklistTasksTask<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  params2: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTasksV1ListsTasklistTasksTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1
          .lists(params)
          .tasks(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksV1ListsTasklistTasksTaskMoveKey() {
  return ['tasks', '/tasks/v1/lists/{tasklist}/tasks/{task}/move', 'POST'] as const
}

export function usePostTasksV1ListsTasklistTasksTaskMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks.v1.lists>[0],
  params2: Parameters<ReturnType<typeof client.tasks.v1.lists>['tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksV1ListsTasklistTasksTaskMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks.v1.lists>['tasks']>['move']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1
          .lists(params)
          .tasks(params2)
          .move.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksV1UsersMeListsKey(
  options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/v1/users/@me/lists', keyArgs] as const
}

export function useGetTasksV1UsersMeLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksV1UsersMeListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.v1.users['@me'].lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksV1UsersMeLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksV1UsersMeListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.v1.users['@me'].lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTasksV1UsersMeListsKey() {
  return ['tasks', '/tasks/v1/users/@me/lists', 'POST'] as const
}

export function usePostTasksV1UsersMeLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[0]
      options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksV1UsersMeListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[0]
        options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[0]
            options?: Parameters<(typeof client.tasks.v1.users)['@me']['lists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1.users['@me'].lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksV1UsersMeListsTasklistKey(
  params: Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0],
) {
  return ['tasks', '/tasks/v1/users/@me/lists/{tasklist}', params] as const
}

export function useGetTasksV1UsersMeListsTasklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksV1UsersMeListsTasklistKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.v1.users['@me'].lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksV1UsersMeListsTasklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTasksV1UsersMeListsTasklistKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.v1.users['@me'].lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTasksV1UsersMeListsTasklistKey() {
  return ['tasks', '/tasks/v1/users/@me/lists/{tasklist}', 'PUT'] as const
}

export function usePutTasksV1UsersMeListsTasklist<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTasksV1UsersMeListsTasklistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1.users['@me']
          .lists(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTasksV1UsersMeListsTasklistKey() {
  return ['tasks', '/tasks/v1/users/@me/lists/{tasklist}', 'DELETE'] as const
}

export function useDeleteTasksV1UsersMeListsTasklist<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksV1UsersMeListsTasklistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1.users['@me']
          .lists(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTasksV1UsersMeListsTasklistKey() {
  return ['tasks', '/tasks/v1/users/@me/lists/{tasklist}', 'PATCH'] as const
}

export function usePatchTasksV1UsersMeListsTasklist<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tasks.v1.users)['@me']['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTasksV1UsersMeListsTasklistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.tasks.v1.users)['@me']['lists']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.v1.users['@me']
          .lists(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
