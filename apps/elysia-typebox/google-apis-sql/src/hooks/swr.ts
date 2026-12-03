import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSqlKey() {
  return ['sql'] as const
}

export function getGetSqlV1beta4FlagsKey(
  options?: Parameters<typeof client.sql.v1beta4.flags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sql', '/sql/v1beta4/flags', keyArgs] as const
}

export function useGetSqlV1beta4Flags<
  TError = Exclude<Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sql.v1beta4.flags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4FlagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4.flags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSqlV1beta4Flags<
  TError = Exclude<Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sql.v1beta4.flags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4FlagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sql.v1beta4.flags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4.flags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSqlV1beta4ProjectsProjectInstancesKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sql', '/sql/v1beta4/projects/{project}/instances', params, keyArgs] as const
}

export function useGetSqlV1beta4ProjectsProjectInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
          .projects(params)
          .instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSqlV1beta4ProjectsProjectInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
          .projects(params)
          .instances.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSqlV1beta4ProjectsProjectInstancesKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>[0]
        options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
          .projects(params)
          .instances.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
) {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}', params, params2] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPutSqlV1beta4ProjectsProjectInstancesInstanceKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}', 'PUT'] as const
}

export function usePutSqlV1beta4ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSqlV1beta4ProjectsProjectInstancesInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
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
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}', 'DELETE'] as const
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSqlV1beta4ProjectsProjectInstancesInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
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
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPatchSqlV1beta4ProjectsProjectInstancesInstanceKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}', 'PATCH'] as const
}

export function usePatchSqlV1beta4ProjectsProjectInstancesInstance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSqlV1beta4ProjectsProjectInstancesInstanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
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
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceAddServerCaKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/addServerCa',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceAddServerCa<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['addServerCa']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['addServerCa']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['addServerCa']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['addServerCa']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceAddServerCaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['addServerCa']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['addServerCa']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['addServerCa']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['addServerCa']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['addServerCa']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['backupRuns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsKey(
            params,
            params2,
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
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['backupRuns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['backupRuns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsKey(
            params,
            params2,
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
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['backupRuns']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceBackupRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['backupRuns']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['backupRuns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['backupRuns']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['backupRuns']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['backupRuns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['backupRuns']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['backupRuns']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['backupRuns']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['backupRuns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
  >[0],
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/backupRuns/{id}',
    'DELETE',
  ] as const
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSqlV1beta4ProjectsProjectInstancesInstanceBackupRunsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['backupRuns']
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
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['backupRuns']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.sql.v1beta4.projects>['instances']
                >['backupRuns']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceCloneKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/clone', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['clone']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.sql.v1beta4.projects>['instances']
    >['connectSettings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/connectSettings',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceConnectSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['connectSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['connectSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.sql.v1beta4.projects>['instances']
      >['connectSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsKey(
            params,
            params2,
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
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['connectSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceConnectSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['connectSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['connectSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.sql.v1beta4.projects>['instances']
      >['connectSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceConnectSettingsKey(
            params,
            params2,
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
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['connectSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeralKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/createEphemeral',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeral<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['createEphemeral']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['createEphemeral']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['createEphemeral']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['createEphemeral']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceCreateEphemeralKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['createEphemeral']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['createEphemeral']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['createEphemeral']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['createEphemeral']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['createEphemeral']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceDatabasesKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases',
    params,
    params2,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['databases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceDatabasesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['databases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['databases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceDatabasesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['databases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceDatabasesKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/databases', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['databases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['databases']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['databases']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['databases']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['databases']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['databases']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['databases']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['databases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
  >[0],
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseKey(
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
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseKey(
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
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPutSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
    'PUT',
  ] as const
}

export function usePutSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
    'DELETE',
  ] as const
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPatchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/databases/{database}',
    'PATCH',
  ] as const
}

export function usePatchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchSqlV1beta4ProjectsProjectInstancesInstanceDatabasesDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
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
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['databases']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceDemoteMasterKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/demoteMaster',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceDemoteMaster<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['demoteMaster']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['demoteMaster']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['demoteMaster']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['demoteMaster']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceDemoteMasterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['demoteMaster']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['demoteMaster']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['demoteMaster']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['demoteMaster']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['demoteMaster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceExportKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/export', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceExport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['export']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['export']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['export']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['export']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['export']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceFailoverKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/failover', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceFailover<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['failover']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['failover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['failover']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['failover']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceFailoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['failover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['failover']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['failover']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['failover']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['failover']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/getDiskShrinkConfig',
    params,
    params2,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['getDiskShrinkConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['getDiskShrinkConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.sql.v1beta4.projects>['instances']
      >['getDiskShrinkConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['getDiskShrinkConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['getDiskShrinkConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['getDiskShrinkConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.sql.v1beta4.projects>['instances']
      >['getDiskShrinkConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceGetDiskShrinkConfigKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['getDiskShrinkConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceImportKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/import', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceImport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['import']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['import']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['import']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceListServerCasKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/listServerCas',
    params,
    params2,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceListServerCas<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['listServerCas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['listServerCas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.sql.v1beta4.projects>['instances']
      >['listServerCas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceListServerCasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['listServerCas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceListServerCas<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['listServerCas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['listServerCas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.sql.v1beta4.projects>['instances']
      >['listServerCas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceListServerCasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['listServerCas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrinkKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/performDiskShrink',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrink<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['performDiskShrink']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['performDiskShrink']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['performDiskShrink']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstancePerformDiskShrinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['performDiskShrink']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['performDiskShrink']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['performDiskShrink']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstancePromoteReplicaKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/promoteReplica',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstancePromoteReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['promoteReplica']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['promoteReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['promoteReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['promoteReplica']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstancePromoteReplicaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['promoteReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['promoteReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['promoteReplica']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['promoteReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['promoteReplica']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenanceKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/rescheduleMaintenance',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenance<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rescheduleMaintenance']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['rescheduleMaintenance']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['rescheduleMaintenance']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceRescheduleMaintenanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['rescheduleMaintenance']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['rescheduleMaintenance']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['rescheduleMaintenance']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSizeKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/resetReplicaSize',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSize<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetReplicaSize']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['resetReplicaSize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetReplicaSize']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetReplicaSize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceResetReplicaSizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['resetReplicaSize']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetReplicaSize']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetReplicaSize']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['resetReplicaSize']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['resetReplicaSize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfigKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/resetSslConfig',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['resetSslConfig']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['resetSslConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetSslConfig']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetSslConfig']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceResetSslConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['resetSslConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetSslConfig']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['resetSslConfig']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['resetSslConfig']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['resetSslConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRestartKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/restart', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceRestart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['restart']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['restart']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackupKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/restoreBackup',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackup<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['restoreBackup']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['restoreBackup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['restoreBackup']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['restoreBackup']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceRestoreBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['restoreBackup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['restoreBackup']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['restoreBackup']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['restoreBackup']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['restoreBackup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCaKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/rotateServerCa',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCa<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['rotateServerCa']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['rotateServerCa']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['rotateServerCa']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['rotateServerCa']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceRotateServerCaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['rotateServerCa']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['rotateServerCa']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['rotateServerCa']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['rotateServerCa']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['rotateServerCa']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceSslCertsKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts',
    params,
    params2,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceSslCerts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['sslCerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceSslCertsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['sslCerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceSslCerts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['sslCerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceSslCertsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['sslCerts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceSslCertsKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceSslCerts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['sslCerts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['sslCerts']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['sslCerts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceSslCertsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['sslCerts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['sslCerts']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['sslCerts']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['sslCerts']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['sslCerts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
  >[0],
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey(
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
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey(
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
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/sslCerts/{sha1Fingerprint}',
    'DELETE',
  ] as const
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1Fingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteSqlV1beta4ProjectsProjectInstancesInstanceSslCertsSha1FingerprintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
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
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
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
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['sslCerts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSyncKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/startExternalSync',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSync<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startExternalSync']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['startExternalSync']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['startExternalSync']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceStartExternalSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['startExternalSync']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['startExternalSync']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['startExternalSync']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceStartReplicaKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/startReplica',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceStartReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['startReplica']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['startReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['startReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['startReplica']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceStartReplicaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['startReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['startReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['startReplica']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['startReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['startReplica']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceStopReplicaKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/stopReplica',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceStopReplica<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['stopReplica']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['stopReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['stopReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['stopReplica']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceStopReplicaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['stopReplica']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['stopReplica']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['stopReplica']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['stopReplica']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['stopReplica']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceTruncateLogKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/truncateLog',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceTruncateLog<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['truncateLog']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['truncateLog']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['truncateLog']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['truncateLog']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceTruncateLogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['truncateLog']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['truncateLog']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['truncateLog']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['truncateLog']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['truncateLog']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceUsersKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
) {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/users',
    params,
    params2,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceUsersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceUsersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPutSqlV1beta4ProjectsProjectInstancesInstanceUsersKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/users', 'PUT'] as const
}

export function usePutSqlV1beta4ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSqlV1beta4ProjectsProjectInstancesInstanceUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['put']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceUsersKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/users', 'POST'] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['post']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getDeleteSqlV1beta4ProjectsProjectInstancesInstanceUsersKey() {
  return ['sql', '/sql/v1beta4/projects/{project}/instances/{instance}/users', 'DELETE'] as const
}

export function useDeleteSqlV1beta4ProjectsProjectInstancesInstanceUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['users']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSqlV1beta4ProjectsProjectInstancesInstanceUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
            >['users']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']['delete']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['users']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectInstancesInstanceUsersNameKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/users/{name}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetSqlV1beta4ProjectsProjectInstancesInstanceUsersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceUsersNameKey(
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
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectInstancesInstanceUsersName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectInstancesInstanceUsersNameKey(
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
              ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['instances']>['users']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getPostSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsKey() {
  return [
    'sql',
    '/sql/v1beta4/projects/{project}/instances/{instance}/verifyExternalSyncSettings',
    'POST',
  ] as const
}

export function usePostSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.sql.v1beta4.projects>['instances']
        >['verifyExternalSyncSettings']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['instances']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['verifyExternalSyncSettings']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['verifyExternalSyncSettings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostSqlV1beta4ProjectsProjectInstancesInstanceVerifyExternalSyncSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
          >['verifyExternalSyncSettings']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.sql.v1beta4.projects>['instances']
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
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['verifyExternalSyncSettings']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.sql.v1beta4.projects>['instances']
              >['verifyExternalSyncSettings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectOperationsKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sql', '/sql/v1beta4/projects/{project}/operations', params, keyArgs] as const
}

export function useGetSqlV1beta4ProjectsProjectOperations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
          .projects(params)
          .operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSqlV1beta4ProjectsProjectOperations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
          .projects(params)
          .operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSqlV1beta4ProjectsProjectOperationsOperationKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']>[0],
) {
  return ['sql', '/sql/v1beta4/projects/{project}/operations/{operation}', params, params2] as const
}

export function useGetSqlV1beta4ProjectsProjectOperationsOperation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectOperationsOperationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function useImmutableGetSqlV1beta4ProjectsProjectOperationsOperation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  params2: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['operations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectOperationsOperationKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['operations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4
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

export function getGetSqlV1beta4ProjectsProjectTiersKey(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
) {
  return ['sql', '/sql/v1beta4/projects/{project}/tiers', params] as const
}

export function useGetSqlV1beta4ProjectsProjectTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectTiersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4.projects(params).tiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSqlV1beta4ProjectsProjectTiers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sql.v1beta4.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSqlV1beta4ProjectsProjectTiersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sql.v1beta4.projects>['tiers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sql.v1beta4.projects(params).tiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
