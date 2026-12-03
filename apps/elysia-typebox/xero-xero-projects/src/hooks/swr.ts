import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getProjectsKey() {
  return ['Projects'] as const
}

export function getProjectsUsersKey() {
  return ['ProjectsUsers'] as const
}

export function getGetProjectsKey(options?: Parameters<typeof client.Projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Projects', '/Projects', keyArgs] as const
}

export function useGetProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.Projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsKey() {
  return ['Projects', '/Projects', 'POST'] as const
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.Projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.Projects.post>[0]
      options?: Parameters<typeof client.Projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.Projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.Projects.post>[0]
        options?: Parameters<typeof client.Projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.Projects.post>[0]
            options?: Parameters<typeof client.Projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.Projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdKey(params: Parameters<typeof client.Projects>[0]) {
  return ['Projects', '/Projects/{projectId}', params] as const
}

export function useGetProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectsProjectIdKey() {
  return ['Projects', '/Projects/{projectId}', 'PUT'] as const
}

export function usePutProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Projects>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.Projects>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Projects>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Projects(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProjectsProjectIdKey() {
  return ['Projects', '/Projects/{projectId}', 'PATCH'] as const
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Projects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.Projects>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Projects>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.Projects>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.Projects>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Projects(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsUsersKey(options?: Parameters<typeof client.ProjectsUsers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ProjectsUsers', '/ProjectsUsers', keyArgs] as const
}

export function useGetProjectsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.ProjectsUsers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ProjectsUsers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ProjectsUsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.ProjectsUsers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ProjectsUsers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ProjectsUsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectIdTasksKey(
  params: Parameters<typeof client.Projects>[0],
  options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Projects', '/Projects/{projectId}/Tasks', params, keyArgs] as const
}

export function useGetProjectsProjectIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).Tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).Tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdTasksKey() {
  return ['Projects', '/Projects/{projectId}/Tasks', 'POST'] as const
}

export function usePostProjectsProjectIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Projects(params).Tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdTasksTaskIdKey(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
) {
  return ['Projects', '/Projects/{projectId}/Tasks/{taskId}', params, params2] as const
}

export function useGetProjectsProjectIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTasksTaskIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).Tasks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTasksTaskIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).Tasks(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectsProjectIdTasksTaskIdKey() {
  return ['Projects', '/Projects/{projectId}/Tasks/{taskId}', 'PUT'] as const
}

export function usePutProjectsProjectIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdTasksTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Projects(params)
          .Tasks(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdTasksTaskIdKey() {
  return ['Projects', '/Projects/{projectId}/Tasks/{taskId}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdTasksTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Projects(params)
          .Tasks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdTimeKey(
  params: Parameters<typeof client.Projects>[0],
  options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Projects', '/Projects/{projectId}/Time', params, keyArgs] as const
}

export function useGetProjectsProjectIdTime<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTimeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).Time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdTime<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTimeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).Time.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsProjectIdTimeKey() {
  return ['Projects', '/Projects/{projectId}/Time', 'POST'] as const
}

export function usePostProjectsProjectIdTime<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsProjectIdTimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[0]
        options?: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.Projects(params).Time.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdTimeTimeEntryIdKey(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
) {
  return ['Projects', '/Projects/{projectId}/Time/{timeEntryId}', params, params2] as const
}

export function useGetProjectsProjectIdTimeTimeEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTimeTimeEntryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).Time(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdTimeTimeEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdTimeTimeEntryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.Projects(params).Time(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProjectsProjectIdTimeTimeEntryIdKey() {
  return ['Projects', '/Projects/{projectId}/Time/{timeEntryId}', 'PUT'] as const
}

export function usePutProjectsProjectIdTimeTimeEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProjectsProjectIdTimeTimeEntryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Projects(params)
          .Time(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProjectsProjectIdTimeTimeEntryIdKey() {
  return ['Projects', '/Projects/{projectId}/Time/{timeEntryId}', 'DELETE'] as const
}

export function useDeleteProjectsProjectIdTimeTimeEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProjectsProjectIdTimeTimeEntryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .Projects(params)
          .Time(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
