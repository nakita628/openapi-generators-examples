import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1FlagsKey(options?: Parameters<typeof client.v1.flags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flags', keyArgs] as const
}

export function useGetV1Flags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.flags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.flags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.flags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Flags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.flags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.flags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.flags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project}/instances', params, keyArgs] as const
}

export function useGetV1ProjectsProjectInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesKey() {
  return ['v1', '/v1/projects/{project}/instances', 'POST'] as const
}

export function usePostV1ProjectsProjectInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['instances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['instances']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
) {
  return ['v1', '/v1/projects/{project}/instances/{instance}', params, params2] as const
}

export function useGetV1ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ProjectsProjectInstancesInstanceKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}', 'PUT'] as const
}

export function usePutV1ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ProjectsProjectInstancesInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectInstancesInstanceKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}', 'DELETE'] as const
}

export function useDeleteV1ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectInstancesInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ProjectsProjectInstancesInstanceKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}', 'PATCH'] as const
}

export function usePatchV1ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ProjectsProjectInstancesInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceAddServerCaKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/addServerCa', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceAddServerCa<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceAddServerCaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['addServerCa']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .addServerCa.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceBackupRunsKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/backupRuns',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1ProjectsProjectInstancesInstanceBackupRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceBackupRunsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .backupRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceBackupRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceBackupRunsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .backupRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceBackupRunsKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/backupRuns', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceBackupRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceBackupRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .backupRuns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceBackupRunsIdKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
  >[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/backupRuns/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1ProjectsProjectInstancesInstanceBackupRunsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceBackupRunsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .backupRuns(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceBackupRunsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceBackupRunsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .backupRuns(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectInstancesInstanceBackupRunsIdKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/backupRuns/{id}', 'DELETE'] as const
}

export function useDeleteV1ProjectsProjectInstancesInstanceBackupRunsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectInstancesInstanceBackupRunsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
          >['delete']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['backupRuns']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .backupRuns(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceCloneKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/clone', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceConnectSettingsKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/connectSettings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1ProjectsProjectInstancesInstanceConnectSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceConnectSettingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .connectSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceConnectSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceConnectSettingsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['connectSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .connectSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceCreateEphemeralKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/createEphemeral', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceCreateEphemeral<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['createEphemeral']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceCreateEphemeralKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['createEphemeral']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['createEphemeral']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['createEphemeral']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['createEphemeral']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .createEphemeral.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceDatabasesKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
) {
  return ['v1', '/v1/projects/{project}/instances/{instance}/databases', params, params2] as const
}

export function useGetV1ProjectsProjectInstancesInstanceDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceDatabasesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceDatabasesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceDatabasesKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/databases', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .databases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceDatabasesDatabaseKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
  >[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/databases/{database}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceDatabasesDatabaseKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .databases(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceDatabasesDatabaseKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .databases(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ProjectsProjectInstancesInstanceDatabasesDatabaseKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/databases/{database}', 'PUT'] as const
}

export function usePutV1ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ProjectsProjectInstancesInstanceDatabasesDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['put']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .databases(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/databases/{database}',
    'DELETE',
  ] as const
}

export function useDeleteV1ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectInstancesInstanceDatabasesDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['delete']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .databases(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ProjectsProjectInstancesInstanceDatabasesDatabaseKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/databases/{database}',
    'PATCH',
  ] as const
}

export function usePatchV1ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ProjectsProjectInstancesInstanceDatabasesDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
          >['patch']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['databases']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .databases(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceDemoteKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/demote', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceDemote<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceDemoteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demote']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .demote.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceDemoteMasterKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/demoteMaster', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceDemoteMaster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceDemoteMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['demoteMaster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .demoteMaster.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceExportKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/export', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['export']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceFailoverKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/failover', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceFailover<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceFailoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['failover']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .failover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/getDiskShrinkConfig',
    params,
    params2,
  ] as const
}

export function useGetV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getDiskShrinkConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['getDiskShrinkConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getDiskShrinkConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['getDiskShrinkConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .getDiskShrinkConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceGetDiskShrinkConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getDiskShrinkConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['getDiskShrinkConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getDiskShrinkConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceGetDiskShrinkConfigKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['getDiskShrinkConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .getDiskShrinkConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/getLatestRecoveryTime',
    params,
    params2,
  ] as const
}

export function useGetV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['getLatestRecoveryTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['getLatestRecoveryTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getLatestRecoveryTime']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['getLatestRecoveryTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .getLatestRecoveryTime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceGetLatestRecoveryTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['getLatestRecoveryTime']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['getLatestRecoveryTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['getLatestRecoveryTime']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceGetLatestRecoveryTimeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['getLatestRecoveryTime']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .getLatestRecoveryTime.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceImportKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/import', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceListServerCasKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/listServerCas',
    params,
    params2,
  ] as const
}

export function useGetV1ProjectsProjectInstancesInstanceListServerCas<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceListServerCasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .listServerCas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceListServerCas<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceListServerCasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['listServerCas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .listServerCas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstancePerformDiskShrinkKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/performDiskShrink', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstancePerformDiskShrink<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['performDiskShrink']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['performDiskShrink']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['performDiskShrink']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['performDiskShrink']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstancePerformDiskShrinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['performDiskShrink']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['performDiskShrink']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['performDiskShrink']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['performDiskShrink']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['performDiskShrink']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .performDiskShrink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstancePromoteReplicaKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/promoteReplica', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstancePromoteReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstancePromoteReplicaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['promoteReplica']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['promoteReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['promoteReplica']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .promoteReplica.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceReencryptKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/reencrypt', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceReencrypt<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceReencryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['reencrypt']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .reencrypt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceRescheduleMaintenanceKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/rescheduleMaintenance',
    'POST',
  ] as const
}

export function usePostV1ProjectsProjectInstancesInstanceRescheduleMaintenance<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['rescheduleMaintenance']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['rescheduleMaintenance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['rescheduleMaintenance']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['rescheduleMaintenance']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceRescheduleMaintenanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['rescheduleMaintenance']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['rescheduleMaintenance']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['rescheduleMaintenance']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['rescheduleMaintenance']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['rescheduleMaintenance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .rescheduleMaintenance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceResetReplicaSizeKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/resetReplicaSize', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceResetReplicaSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['resetReplicaSize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceResetReplicaSizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['resetReplicaSize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetReplicaSize']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['resetReplicaSize']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['resetReplicaSize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .resetReplicaSize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceResetSslConfigKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/resetSslConfig', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceResetSslConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceResetSslConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['resetSslConfig']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['resetSslConfig']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['resetSslConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .resetSslConfig.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceRestartKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/restart', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceRestart<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restart']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceRestoreBackupKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/restoreBackup', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceRestoreBackup<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceRestoreBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['restoreBackup']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['restoreBackup']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['restoreBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .restoreBackup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceRotateServerCaKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/rotateServerCa', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceRotateServerCa<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceRotateServerCaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['rotateServerCa']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['rotateServerCa']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['rotateServerCa']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .rotateServerCa.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceSslCertsKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
) {
  return ['v1', '/v1/projects/{project}/instances/{instance}/sslCerts', params, params2] as const
}

export function useGetV1ProjectsProjectInstancesInstanceSslCerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceSslCertsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .sslCerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceSslCerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceSslCertsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .sslCerts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceSslCertsKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/sslCerts', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceSslCerts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceSslCertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .sslCerts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
  >[0],
) {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .sslCerts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .sslCerts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    'DELETE',
  ] as const
}

export function useDeleteV1ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
          >['delete']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['instances']>['sslCerts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .sslCerts(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceStartExternalSyncKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/startExternalSync', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceStartExternalSync<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startExternalSync']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['startExternalSync']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['startExternalSync']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['startExternalSync']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceStartExternalSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['startExternalSync']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['startExternalSync']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['startExternalSync']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['startExternalSync']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['startExternalSync']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .startExternalSync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceStartReplicaKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/startReplica', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceStartReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceStartReplicaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['startReplica']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .startReplica.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceStopReplicaKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/stopReplica', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceStopReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceStopReplicaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['stopReplica']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .stopReplica.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceSwitchoverKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/switchover', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceSwitchover<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceSwitchoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['switchover']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .switchover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceTruncateLogKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/truncateLog', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceTruncateLog<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceTruncateLogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['truncateLog']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .truncateLog.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceUsersKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
) {
  return ['v1', '/v1/projects/{project}/instances/{instance}/users', params, params2] as const
}

export function useGetV1ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceUsersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceUsersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ProjectsProjectInstancesInstanceUsersKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/users', 'PUT'] as const
}

export function usePutV1ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ProjectsProjectInstancesInstanceUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .users.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceUsersKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/users', 'POST'] as const
}

export function usePostV1ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectInstancesInstanceUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProjectsProjectInstancesInstanceUsersKey() {
  return ['v1', '/v1/projects/{project}/instances/{instance}/users', 'DELETE'] as const
}

export function useDeleteV1ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsProjectInstancesInstanceUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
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
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .users.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectInstancesInstanceUsersNameKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/users/{name}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1ProjectsProjectInstancesInstanceUsersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceUsersNameKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .users(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectInstancesInstanceUsersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectInstancesInstanceUsersNameKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.projects>['instances']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .users(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsKey() {
  return [
    'v1',
    '/v1/projects/{project}/instances/{instance}/verifyExternalSyncSettings',
    'POST',
  ] as const
}

export function usePostV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['verifyExternalSyncSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['verifyExternalSyncSettings']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['verifyExternalSyncSettings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.projects>['instances']
            >['verifyExternalSyncSettings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['verifyExternalSyncSettings']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v1.projects>['instances']
          >['verifyExternalSyncSettings']['post']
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
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['verifyExternalSyncSettings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['instances']
              >['verifyExternalSyncSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .instances(params2)
          .verifyExternalSyncSettings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectOperationsKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project}/operations', params, keyArgs] as const
}

export function useGetV1ProjectsProjectOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProjectsProjectOperationsOperationKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['operations']>[0],
) {
  return ['v1', '/v1/projects/{project}/operations/{operation}', params, params2] as const
}

export function useGetV1ProjectsProjectOperationsOperation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectOperationsOperationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .operations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectOperationsOperation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectOperationsOperationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .projects(params)
          .operations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectOperationsOperationCancelKey() {
  return ['v1', '/v1/projects/{project}/operations/{operation}/cancel', 'POST'] as const
}

export function usePostV1ProjectsProjectOperationsOperationCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['operations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectOperationsOperationCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['operations']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          .operations(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsProjectTiersKey(params: Parameters<typeof client.v1.projects>[0]) {
  return ['v1', '/v1/projects/{project}/tiers', params] as const
}

export function useGetV1ProjectsProjectTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['tiers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectTiersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).tiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['tiers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectTiersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params).tiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
