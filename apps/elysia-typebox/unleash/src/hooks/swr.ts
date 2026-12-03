import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getEdgeKey() {
  return ['edge'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getInviteKey() {
  return ['invite'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getGetApiAdminProjectsKey(
  options?: Parameters<typeof client.api.admin.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/projects', keyArgs] as const
}

export function useGetApiAdminProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsKey() {
  return ['api', '/api/admin/projects', 'POST'] as const
}

export function usePostApiAdminProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.projects.post>[0]
      options?: Parameters<typeof client.api.admin.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.admin.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.projects.post>[0]
        options?: Parameters<typeof client.api.admin.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.projects.post>[0]
            options?: Parameters<typeof client.api.admin.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsValidateKey() {
  return ['api', '/api/admin/projects/validate', 'POST'] as const
}

export function usePostApiAdminProjectsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.projects.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.projects.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.projects.validate.post>[0]
      options?: Parameters<typeof client.api.admin.projects.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.projects.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.projects.validate.post>[0]
        options?: Parameters<typeof client.api.admin.projects.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.projects.validate.post>[0]
            options?: Parameters<typeof client.api.admin.projects.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.projects.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdKey() {
  return ['api', '/api/admin/projects/{projectId}', 'PUT'] as const
}

export function usePutApiAdminProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.projects(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdKey() {
  return ['api', '/api/admin/projects/{projectId}', 'DELETE'] as const
}

export function useDeleteApiAdminProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdSettingsKey() {
  return ['api', '/api/admin/projects/{projectId}/settings', 'PUT'] as const
}

export function usePutApiAdminProjectsProjectIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsArchiveProjectIdKey() {
  return ['api', '/api/admin/projects/archive/{projectId}', 'POST'] as const
}

export function usePostApiAdminProjectsArchiveProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.archive>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects.archive>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.archive>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsArchiveProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.archive>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects.archive>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.projects
          .archive(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsReviveProjectIdKey() {
  return ['api', '/api/admin/projects/revive/{projectId}', 'POST'] as const
}

export function usePostApiAdminProjectsReviveProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.revive>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects.revive>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.revive>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsReviveProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.revive>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects.revive>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.projects
          .revive(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdAccessKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/access', params] as const
}

export function useGetApiAdminProjectsProjectIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdAccessKey() {
  return ['api', '/api/admin/projects/{projectId}/access', 'PUT'] as const
}

export function usePutApiAdminProjectsProjectIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .access.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdAccessKey() {
  return ['api', '/api/admin/projects/{projectId}/access', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['access']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['access']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .access.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsRolesRoleIdAccessKey(
  params: Parameters<typeof client.api.admin.projects.roles>[0],
) {
  return ['api', '/api/admin/projects/roles/{roleId}/access', params] as const
}

export function useGetApiAdminProjectsRolesRoleIdAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsRolesRoleIdAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects
          .roles(params)
          .access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsRolesRoleIdAccess<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsRolesRoleIdAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects.roles>['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects
          .roles(params)
          .access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdUsersUserIdRolesKey() {
  return ['api', '/api/admin/projects/{projectId}/users/{userId}/roles', 'PUT'] as const
}

export function usePutApiAdminProjectsProjectIdUsersUserIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdUsersUserIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .users(params2)
          .roles.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdUsersUserIdRolesKey() {
  return ['api', '/api/admin/projects/{projectId}/users/{userId}/roles', 'DELETE'] as const
}

export function useDeleteApiAdminProjectsProjectIdUsersUserIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdUsersUserIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['users']>['roles']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .users(params2)
          .roles.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdGroupsGroupIdRolesKey() {
  return ['api', '/api/admin/projects/{projectId}/groups/{groupId}/roles', 'PUT'] as const
}

export function usePutApiAdminProjectsProjectIdGroupsGroupIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdGroupsGroupIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .groups(params2)
          .roles.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdGroupsGroupIdRolesKey() {
  return ['api', '/api/admin/projects/{projectId}/groups/{groupId}/roles', 'DELETE'] as const
}

export function useDeleteApiAdminProjectsProjectIdGroupsGroupIdRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdGroupsGroupIdRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['groups']>['roles']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .groups(params2)
          .roles.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/changeProject',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameChangeProject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['changeProject']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['changeProject']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['changeProject']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['changeProject']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['changeProject']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['changeProject']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['changeProject']['post']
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
                ReturnType<typeof client.api.admin.projects>['features']
              >['changeProject']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['changeProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .changeProject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminPermissionsKey() {
  return ['api', '/api/admin/permissions'] as const
}

export function useGetApiAdminPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.permissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.permissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminPermissionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminPermissions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.permissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.permissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminPermissionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminMetricsRpsKey() {
  return ['api', '/api/admin/metrics/rps'] as const
}

export function useGetApiAdminMetricsRps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.metrics.rps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminMetricsRpsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.rps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsRps<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.metrics.rps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminMetricsRpsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.rps.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.rps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminMetricsTrafficKey(
  options: Parameters<typeof client.api.admin.metrics.traffic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/metrics/traffic', keyArgs] as const
}

export function useGetApiAdminMetricsTraffic<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.admin.metrics.traffic.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsTrafficKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.traffic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsTraffic<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.admin.metrics.traffic.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsTrafficKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.traffic.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.traffic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminMetricsConnectionKey(
  options: Parameters<typeof client.api.admin.metrics.connection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/metrics/connection', keyArgs] as const
}

export function useGetApiAdminMetricsConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.admin.metrics.connection.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsConnectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.connection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.admin.metrics.connection.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsConnectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.connection.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.connection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminMetricsRequestKey(
  options: Parameters<typeof client.api.admin.metrics.request.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/metrics/request', keyArgs] as const
}

export function useGetApiAdminMetricsRequest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.admin.metrics.request.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsRequestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.request.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsRequest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.admin.metrics.request.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsRequestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.request.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.request.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminNotificationsKey() {
  return ['api', '/api/admin/notifications'] as const
}

export function useGetApiAdminNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.notifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminNotificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.notifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.notifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminNotificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.notifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminNotificationsReadKey() {
  return ['api', '/api/admin/notifications/read', 'POST'] as const
}

export function usePostApiAdminNotificationsRead<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.notifications.read.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.notifications.read.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.notifications.read.post>[0]
      options?: Parameters<typeof client.api.admin.notifications.read.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminNotificationsReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.notifications.read.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.notifications.read.post>[0]
        options?: Parameters<typeof client.api.admin.notifications.read.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.notifications.read.post>[0]
            options?: Parameters<typeof client.api.admin.notifications.read.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.notifications.read.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminInsightsLifecycleKey(
  options?: Parameters<typeof client.api.admin.insights.lifecycle.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/insights/lifecycle', keyArgs] as const
}

export function useGetApiAdminInsightsLifecycle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.insights.lifecycle.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInsightsLifecycleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.insights.lifecycle.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminInsightsLifecycle<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.insights.lifecycle.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInsightsLifecycleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.insights.lifecycle.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.insights.lifecycle.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminInsightsKey(
  options?: Parameters<typeof client.api.admin.insights.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/insights', keyArgs] as const
}

export function useGetApiAdminInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.insights.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.insights.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.insights.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInsightsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.insights.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.insights.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.insights.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.insights.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInsightsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.insights.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminEmailSubscriptionSubscriptionKey() {
  return ['api', '/api/admin/email-subscription/{subscription}', 'PUT'] as const
}

export function usePutApiAdminEmailSubscriptionSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['email-subscription']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminEmailSubscriptionSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['email-subscription']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['email-subscription'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminEmailSubscriptionSubscriptionKey() {
  return ['api', '/api/admin/email-subscription/{subscription}', 'DELETE'] as const
}

export function useDeleteApiAdminEmailSubscriptionSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['email-subscription']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.admin)['email-subscription']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminEmailSubscriptionSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['email-subscription']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.admin)['email-subscription']>['delete']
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
              ReturnType<(typeof client.api.admin)['email-subscription']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['email-subscription']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['email-subscription'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminLicensedUsersKey() {
  return ['api', '/api/admin/licensed-users'] as const
}

export function useGetApiAdminLicensedUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['licensed-users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminLicensedUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['licensed-users'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminLicensedUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['licensed-users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminLicensedUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['licensed-users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['licensed-users'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiClientMetricsEdgeKey() {
  return ['api', '/api/client/metrics/edge', 'POST'] as const
}

export function usePostApiClientMetricsEdge<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.metrics.edge.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.client.metrics.edge.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.client.metrics.edge.post>[0]
      options?: Parameters<typeof client.api.client.metrics.edge.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClientMetricsEdgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.client.metrics.edge.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.client.metrics.edge.post>[0]
        options?: Parameters<typeof client.api.client.metrics.edge.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.client.metrics.edge.post>[0]
            options?: Parameters<typeof client.api.client.metrics.edge.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.client.metrics.edge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiClientEdgeLicensingHeartbeatKey() {
  return ['api', '/api/client/edge-licensing/heartbeat', 'POST'] as const
}

export function usePostApiClientEdgeLicensingHeartbeat<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>[0]
      options?: Parameters<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClientEdgeLicensingHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>[0]
        options?: Parameters<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.client)['edge-licensing']['heartbeat']['post']>[0]
            options?: Parameters<
              (typeof client.api.client)['edge-licensing']['heartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.client['edge-licensing'].heartbeat.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReadyKey() {
  return ['ready', '/ready'] as const
}

export function useGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetHealthKey() {
  return ['health', '/health'] as const
}

export function useGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInviteTokenValidateKey(params: Parameters<typeof client.invite>[0]) {
  return ['invite', '/invite/{token}/validate', params] as const
}

export function useGetInviteTokenValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invite>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.invite>['validate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInviteTokenValidateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invite(params).validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInviteTokenValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invite>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.invite>['validate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInviteTokenValidateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invite>['validate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.invite(params).validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInviteTokenSignupKey() {
  return ['invite', '/invite/{token}/signup', 'POST'] as const
}

export function usePostInviteTokenSignup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invite>['signup']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invite>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invite>['signup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.invite>['signup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invite>['signup']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInviteTokenSignupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.invite>['signup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.invite>['signup']['post']>[0]
        options?: Parameters<ReturnType<typeof client.invite>['signup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.invite>['signup']['post']>[0]
            options?: Parameters<ReturnType<typeof client.invite>['signup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invite(params).signup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthSimpleLoginKey() {
  return ['auth', '/auth/simple/login', 'POST'] as const
}

export function usePostAuthSimpleLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.simple.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.simple.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.simple.login.post>[0]
      options?: Parameters<typeof client.auth.simple.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthSimpleLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.simple.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.simple.login.post>[0]
        options?: Parameters<typeof client.auth.simple.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.simple.login.post>[0]
            options?: Parameters<typeof client.auth.simple.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.simple.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthResetValidateKey() {
  return ['auth', '/auth/reset/validate'] as const
}

export function useGetAuthResetValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.reset.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.reset.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.reset.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthResetValidateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth.reset.validate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.reset.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthResetValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.reset.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.reset.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.reset.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthResetValidateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth.reset.validate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.reset.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAuthResetPasswordKey() {
  return ['auth', '/auth/reset/password', 'POST'] as const
}

export function usePostAuthResetPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.reset.password.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.reset.password.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.reset.password.post>[0]
      options?: Parameters<typeof client.auth.reset.password.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.reset.password.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.reset.password.post>[0]
        options?: Parameters<typeof client.auth.reset.password.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.reset.password.post>[0]
            options?: Parameters<typeof client.auth.reset.password.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.reset.password.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthResetValidatePasswordKey() {
  return ['auth', '/auth/reset/validate-password', 'POST'] as const
}

export function usePostAuthResetValidatePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.reset)['validate-password']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.auth.reset)['validate-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.auth.reset)['validate-password']['post']>[0]
      options?: Parameters<(typeof client.auth.reset)['validate-password']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthResetValidatePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.auth.reset)['validate-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.auth.reset)['validate-password']['post']>[0]
        options?: Parameters<(typeof client.auth.reset)['validate-password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.auth.reset)['validate-password']['post']>[0]
            options?: Parameters<(typeof client.auth.reset)['validate-password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.reset['validate-password'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthResetPasswordEmailKey() {
  return ['auth', '/auth/reset/password-email', 'POST'] as const
}

export function usePostAuthResetPasswordEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.reset)['password-email']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.auth.reset)['password-email']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.auth.reset)['password-email']['post']>[0]
      options?: Parameters<(typeof client.auth.reset)['password-email']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthResetPasswordEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.auth.reset)['password-email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.auth.reset)['password-email']['post']>[0]
        options?: Parameters<(typeof client.auth.reset)['password-email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.auth.reset)['password-email']['post']>[0]
            options?: Parameters<(typeof client.auth.reset)['password-email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.reset['password-email'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminFeaturesValidateKey() {
  return ['api', '/api/admin/features/validate', 'POST'] as const
}

export function usePostApiAdminFeaturesValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.features.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.features.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.features.validate.post>[0]
      options?: Parameters<typeof client.api.admin.features.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminFeaturesValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.features.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.features.validate.post>[0]
        options?: Parameters<typeof client.api.admin.features.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.features.validate.post>[0]
            options?: Parameters<typeof client.api.admin.features.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.features.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminFeaturesFeatureNameTagsKey(
  params: Parameters<typeof client.api.admin.features>[0],
) {
  return ['api', '/api/admin/features/{featureName}/tags', params] as const
}

export function useGetApiAdminFeaturesFeatureNameTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.features>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminFeaturesFeatureNameTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.features(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminFeaturesFeatureNameTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.features>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminFeaturesFeatureNameTagsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.features(params).tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminFeaturesFeatureNameTagsKey() {
  return ['api', '/api/admin/features/{featureName}/tags', 'PUT'] as const
}

export function usePutApiAdminFeaturesFeatureNameTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.features>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminFeaturesFeatureNameTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .features(params)
          .tags.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminFeaturesFeatureNameTagsKey() {
  return ['api', '/api/admin/features/{featureName}/tags', 'POST'] as const
}

export function usePostApiAdminFeaturesFeatureNameTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.features>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminFeaturesFeatureNameTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.features>['tags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.features>['tags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .features(params)
          .tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminFeaturesFeatureNameTagsTypeValueKey() {
  return ['api', '/api/admin/features/{featureName}/tags/{type}/{value}', 'DELETE'] as const
}

export function useDeleteApiAdminFeaturesFeatureNameTagsTypeValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.features>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.features>['tags']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminFeaturesFeatureNameTagsTypeValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.admin.features>['tags']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .features(params)
          .tags(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminFeatureTypesKey() {
  return ['api', '/api/admin/feature-types'] as const
}

export function useGetApiAdminFeatureTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['feature-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminFeatureTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['feature-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminFeatureTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['feature-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminFeatureTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['feature-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['feature-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminFeatureTypesIdLifetimeKey() {
  return ['api', '/api/admin/feature-types/{id}/lifetime', 'PUT'] as const
}

export function usePutApiAdminFeatureTypesIdLifetime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['feature-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminFeatureTypesIdLifetimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']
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
              ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['feature-types']>['lifetime']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['feature-types'](params).lifetime.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminArchiveFeatureNameKey() {
  return ['api', '/api/admin/archive/{featureName}', 'DELETE'] as const
}

export function useDeleteApiAdminArchiveFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.archive>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.archive>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.archive>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminArchiveFeatureNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.archive>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.archive>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.archive(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminArchiveReviveFeatureNameKey() {
  return ['api', '/api/admin/archive/revive/{featureName}', 'POST'] as const
}

export function usePostApiAdminArchiveReviveFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.archive.revive>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.archive.revive>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.archive.revive>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminArchiveReviveFeatureNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.archive.revive>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.archive.revive>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.archive
          .revive(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminStrategiesKey() {
  return ['api', '/api/admin/strategies'] as const
}

export function useGetApiAdminStrategies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.strategies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.strategies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.strategies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminStrategiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.strategies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminStrategies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.strategies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.strategies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.strategies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminStrategiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.strategies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminStrategiesKey() {
  return ['api', '/api/admin/strategies', 'POST'] as const
}

export function usePostApiAdminStrategies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.strategies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.strategies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.strategies.post>[0]
      options?: Parameters<typeof client.api.admin.strategies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminStrategiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.strategies.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.strategies.post>[0]
        options?: Parameters<typeof client.api.admin.strategies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.strategies.post>[0]
            options?: Parameters<typeof client.api.admin.strategies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.strategies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminStrategiesNameKey(
  params: Parameters<typeof client.api.admin.strategies>[0],
) {
  return ['api', '/api/admin/strategies/{name}', params] as const
}

export function useGetApiAdminStrategiesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.strategies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.strategies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminStrategiesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.strategies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminStrategiesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.strategies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.strategies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminStrategiesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.strategies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminStrategiesNameKey() {
  return ['api', '/api/admin/strategies/{name}', 'PUT'] as const
}

export function usePutApiAdminStrategiesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.strategies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminStrategiesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.strategies>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.strategies(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminStrategiesNameKey() {
  return ['api', '/api/admin/strategies/{name}', 'DELETE'] as const
}

export function useDeleteApiAdminStrategiesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.strategies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminStrategiesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.strategies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .strategies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminStrategiesStrategyNameDeprecateKey() {
  return ['api', '/api/admin/strategies/{strategyName}/deprecate', 'POST'] as const
}

export function usePostApiAdminStrategiesStrategyNameDeprecate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.strategies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminStrategiesStrategyNameDeprecateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.strategies>['deprecate']['post']>[1]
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
              ReturnType<typeof client.api.admin.strategies>['deprecate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.strategies>['deprecate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .strategies(params)
          .deprecate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminStrategiesStrategyNameReactivateKey() {
  return ['api', '/api/admin/strategies/{strategyName}/reactivate', 'POST'] as const
}

export function usePostApiAdminStrategiesStrategyNameReactivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.strategies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.strategies>['reactivate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminStrategiesStrategyNameReactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.strategies>['reactivate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.strategies>['reactivate']['post']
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
              ReturnType<typeof client.api.admin.strategies>['reactivate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.strategies>['reactivate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .strategies(params)
          .reactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminEventsKey(
  options?: Parameters<typeof client.api.admin.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/events', keyArgs] as const
}

export function useGetApiAdminEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminEventsFeatureNameKey(
  params: Parameters<typeof client.api.admin.events>[0],
) {
  return ['api', '/api/admin/events/{featureName}', params] as const
}

export function useGetApiAdminEventsFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEventsFeatureNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminEventsFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEventsFeatureNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminEventCreatorsKey() {
  return ['api', '/api/admin/event-creators'] as const
}

export function useGetApiAdminEventCreators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['event-creators']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEventCreatorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['event-creators'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminEventCreators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['event-creators']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEventCreatorsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['event-creators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['event-creators'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminPlaygroundKey() {
  return ['api', '/api/admin/playground', 'POST'] as const
}

export function usePostApiAdminPlayground<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.playground.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.playground.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.playground.post>[0]
      options?: Parameters<typeof client.api.admin.playground.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminPlaygroundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.playground.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.playground.post>[0]
        options?: Parameters<typeof client.api.admin.playground.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.playground.post>[0]
            options?: Parameters<typeof client.api.admin.playground.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.playground.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminPlaygroundAdvancedKey() {
  return ['api', '/api/admin/playground/advanced', 'POST'] as const
}

export function usePostApiAdminPlaygroundAdvanced<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.playground.advanced.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.playground.advanced.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.playground.advanced.post>[0]
      options?: Parameters<typeof client.api.admin.playground.advanced.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminPlaygroundAdvancedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.playground.advanced.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.playground.advanced.post>[0]
        options?: Parameters<typeof client.api.admin.playground.advanced.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.playground.advanced.post>[0]
            options?: Parameters<typeof client.api.admin.playground.advanced.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.playground.advanced.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminPlaygroundFeaturesFeatureNameKey() {
  return ['api', '/api/admin/playground/features/{featureName}', 'POST'] as const
}

export function usePostApiAdminPlaygroundFeaturesFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.playground.features>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.playground.features>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.playground.features>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminPlaygroundFeaturesFeatureNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.playground.features>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.playground.features>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.playground
          .features(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminMetricsUnknownFlagsKey() {
  return ['api', '/api/admin/metrics/unknown-flags'] as const
}

export function useGetApiAdminMetricsUnknownFlags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin.metrics)['unknown-flags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsUnknownFlagsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics['unknown-flags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsUnknownFlags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin.metrics)['unknown-flags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsUnknownFlagsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin.metrics)['unknown-flags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics['unknown-flags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminMetricsApplicationsAppNameKey(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
) {
  return ['api', '/api/admin/metrics/applications/{appName}', params] as const
}

export function useGetApiAdminMetricsApplicationsAppName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsApplicationsAppNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics
          .applications(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsApplicationsAppName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsApplicationsAppNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics
          .applications(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminMetricsApplicationsAppNameKey() {
  return ['api', '/api/admin/metrics/applications/{appName}', 'POST'] as const
}

export function usePostApiAdminMetricsApplicationsAppName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminMetricsApplicationsAppNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.metrics.applications>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.metrics
          .applications(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminMetricsApplicationsAppNameKey() {
  return ['api', '/api/admin/metrics/applications/{appName}', 'DELETE'] as const
}

export function useDeleteApiAdminMetricsApplicationsAppName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminMetricsApplicationsAppNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.metrics.applications>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.metrics.applications>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.metrics
          .applications(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminMetricsApplicationsKey(
  options?: Parameters<typeof client.api.admin.metrics.applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/metrics/applications', keyArgs] as const
}

export function useGetApiAdminMetricsApplications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.metrics.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsApplications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.metrics.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsApplicationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.applications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminMetricsApplicationsAppNameOverviewKey(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
) {
  return ['api', '/api/admin/metrics/applications/{appName}/overview', params] as const
}

export function useGetApiAdminMetricsApplicationsAppNameOverview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsApplicationsAppNameOverviewKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics
          .applications(params)
          .overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsApplicationsAppNameOverview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsApplicationsAppNameOverviewKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.metrics.applications>['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics
          .applications(params)
          .overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminMetricsInstancesAppNameEnvironmentEnvironmentKey(
  params: Parameters<typeof client.api.admin.metrics.instances>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.metrics.instances>['environment']>[0],
) {
  return [
    'api',
    '/api/admin/metrics/instances/{appName}/environment/{environment}',
    params,
    params2,
  ] as const
}

export function useGetApiAdminMetricsInstancesAppNameEnvironmentEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.instances>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.metrics.instances>['environment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsInstancesAppNameEnvironmentEnvironmentKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics
          .instances(params)
          .environment(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsInstancesAppNameEnvironmentEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.metrics.instances>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.metrics.instances>['environment']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsInstancesAppNameEnvironmentEnvironmentKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.metrics.instances>['environment']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics
          .instances(params)
          .environment(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminMetricsSdksOutdatedKey() {
  return ['api', '/api/admin/metrics/sdks/outdated'] as const
}

export function useGetApiAdminMetricsSdksOutdated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.metrics.sdks.outdated.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsSdksOutdatedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.sdks.outdated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMetricsSdksOutdated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.metrics.sdks.outdated.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMetricsSdksOutdatedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.metrics.sdks.outdated.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.metrics.sdks.outdated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminClientMetricsFeaturesNameRawKey(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
) {
  return ['api', '/api/admin/client-metrics/features/{name}/raw', params] as const
}

export function useGetApiAdminClientMetricsFeaturesNameRaw<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminClientMetricsFeaturesNameRawKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['client-metrics']
          .features(params)
          .raw.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminClientMetricsFeaturesNameRaw<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminClientMetricsFeaturesNameRawKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.admin)['client-metrics']['features']>['raw']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['client-metrics']
          .features(params)
          .raw.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminClientMetricsFeaturesNameKey(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
) {
  return ['api', '/api/admin/client-metrics/features/{name}', params] as const
}

export function useGetApiAdminClientMetricsFeaturesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminClientMetricsFeaturesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['client-metrics']
          .features(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminClientMetricsFeaturesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['client-metrics']['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminClientMetricsFeaturesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.admin)['client-metrics']['features']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['client-metrics']
          .features(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminUserKey() {
  return ['api', '/api/admin/user'] as const
}

export function useGetApiAdminUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.user.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminUserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.user.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminUserProfileKey() {
  return ['api', '/api/admin/user/profile'] as const
}

export function useGetApiAdminUserProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.user.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserProfileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.user.profile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.user.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUserProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.profile.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.profile.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.user.profile.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserProfileKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.user.profile.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.user.profile.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminUserChangePasswordKey() {
  return ['api', '/api/admin/user/change-password', 'POST'] as const
}

export function usePostApiAdminUserChangePassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.user)['change-password']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.user)['change-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin.user)['change-password']['post']>[0]
      options?: Parameters<(typeof client.api.admin.user)['change-password']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUserChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin.user)['change-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin.user)['change-password']['post']>[0]
        options?: Parameters<(typeof client.api.admin.user)['change-password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin.user)['change-password']['post']>[0]
            options?: Parameters<(typeof client.api.admin.user)['change-password']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.user['change-password'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminUserRolesKey(
  options?: Parameters<typeof client.api.admin.user.roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/user/roles', keyArgs] as const
}

export function useGetApiAdminUserRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.user.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.user.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.user.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUserRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.user.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.user.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.user.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminUserTokensKey() {
  return ['api', '/api/admin/user/tokens'] as const
}

export function useGetApiAdminUserTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.user.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminUserTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.user.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUserTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.user.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminUserTokensKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.user.tokens.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.user.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminUserTokensKey() {
  return ['api', '/api/admin/user/tokens', 'POST'] as const
}

export function usePostApiAdminUserTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.user.tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.user.tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.user.tokens.post>[0]
      options?: Parameters<typeof client.api.admin.user.tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUserTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.user.tokens.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.user.tokens.post>[0]
        options?: Parameters<typeof client.api.admin.user.tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.user.tokens.post>[0]
            options?: Parameters<typeof client.api.admin.user.tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.user.tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminUserTokensIdKey() {
  return ['api', '/api/admin/user/tokens/{id}', 'DELETE'] as const
}

export function useDeleteApiAdminUserTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.user.tokens>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.user.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.user.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminUserTokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.user.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.user.tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.user
          .tokens(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminUiConfigKey() {
  return ['api', '/api/admin/ui-config'] as const
}

export function useGetApiAdminUiConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['ui-config']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminUiConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['ui-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUiConfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['ui-config']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminUiConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['ui-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['ui-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminUiConfigCorsKey() {
  return ['api', '/api/admin/ui-config/cors', 'POST'] as const
}

export function usePostApiAdminUiConfigCors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['ui-config']['cors']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['ui-config']['cors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUiConfigCorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['ui-config']['cors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['ui-config']['cors']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['ui-config'].cors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminContextKey(
  options?: Parameters<typeof client.api.admin.context.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/context', keyArgs] as const
}

export function useGetApiAdminContext<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.context.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.context.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.context.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminContextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.context.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminContext<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.context.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.context.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.context.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminContextKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.context.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminContextKey() {
  return ['api', '/api/admin/context', 'POST'] as const
}

export function usePostApiAdminContext<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.context.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.context.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.context.post>[0]
      options?: Parameters<typeof client.api.admin.context.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.admin.context.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.context.post>[0]
        options?: Parameters<typeof client.api.admin.context.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.context.post>[0]
            options?: Parameters<typeof client.api.admin.context.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.context.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminContextContextFieldKey(
  params: Parameters<typeof client.api.admin.context>[0],
) {
  return ['api', '/api/admin/context/{contextField}', params] as const
}

export function useGetApiAdminContextContextField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.context>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminContextContextFieldKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.context(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminContextContextField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.context>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminContextContextFieldKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.context(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminContextContextFieldKey() {
  return ['api', '/api/admin/context/{contextField}', 'PUT'] as const
}

export function usePutApiAdminContextContextField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.context>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.context>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminContextContextFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.context>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.context>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.context>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.context>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.context(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminContextContextFieldKey() {
  return ['api', '/api/admin/context/{contextField}', 'DELETE'] as const
}

export function useDeleteApiAdminContextContextField<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminContextContextFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.context>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.context(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminContextContextFieldStrategiesKey(
  params: Parameters<typeof client.api.admin.context>[0],
) {
  return ['api', '/api/admin/context/{contextField}/strategies', params] as const
}

export function useGetApiAdminContextContextFieldStrategies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.context>['strategies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminContextContextFieldStrategiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.context(params).strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminContextContextFieldStrategies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.context>['strategies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminContextContextFieldStrategiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['strategies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.context(params).strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminContextContextFieldLegalValuesKey() {
  return ['api', '/api/admin/context/{contextField}/legal-values', 'POST'] as const
}

export function usePostApiAdminContextContextFieldLegalValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminContextContextFieldLegalValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.context>['legal-values']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .context(params)
          ['legal-values'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminContextContextFieldLegalValuesLegalValueKey() {
  return ['api', '/api/admin/context/{contextField}/legal-values/{legalValue}', 'DELETE'] as const
}

export function useDeleteApiAdminContextContextFieldLegalValuesLegalValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.context>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.context>['legal-values']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminContextContextFieldLegalValuesLegalValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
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
              ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.context>['legal-values']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .context(params)
          ['legal-values'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminContextValidateKey() {
  return ['api', '/api/admin/context/validate', 'POST'] as const
}

export function usePostApiAdminContextValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.context.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.context.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.context.validate.post>[0]
      options?: Parameters<typeof client.api.admin.context.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminContextValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.context.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.context.validate.post>[0]
        options?: Parameters<typeof client.api.admin.context.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.context.validate.post>[0]
            options?: Parameters<typeof client.api.admin.context.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.context.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminFeaturesBatchExportKey() {
  return ['api', '/api/admin/features-batch/export', 'POST'] as const
}

export function usePostApiAdminFeaturesBatchExport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['features-batch']['export']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['features-batch']['export']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminFeaturesBatchExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['features-batch']['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['features-batch']['export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['features-batch'].export.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminFeaturesBatchValidateKey() {
  return ['api', '/api/admin/features-batch/validate', 'POST'] as const
}

export function usePostApiAdminFeaturesBatchValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['features-batch']['validate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['features-batch']['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminFeaturesBatchValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['features-batch']['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['features-batch']['validate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['features-batch'].validate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminFeaturesBatchImportKey() {
  return ['api', '/api/admin/features-batch/import', 'POST'] as const
}

export function usePostApiAdminFeaturesBatchImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['features-batch']['import']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['features-batch']['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminFeaturesBatchImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['features-batch']['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['features-batch']['import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['features-batch'].import.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminTagsKey() {
  return ['api', '/api/admin/tags'] as const
}

export function useGetApiAdminTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminTagsKey() {
  return ['api', '/api/admin/tags', 'POST'] as const
}

export function usePostApiAdminTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.tags.post>[0]
      options?: Parameters<typeof client.api.admin.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.admin.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.tags.post>[0]
        options?: Parameters<typeof client.api.admin.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.tags.post>[0]
            options?: Parameters<typeof client.api.admin.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminTagsTypeKey(params: Parameters<typeof client.api.admin.tags>[0]) {
  return ['api', '/api/admin/tags/{type}', params] as const
}

export function useGetApiAdminTagsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTagsTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminTagsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTagsTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminTagsTypeValueKey(
  params: Parameters<typeof client.api.admin.tags>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.tags>>[0],
) {
  return ['api', '/api/admin/tags/{type}/{value}', params, params2] as const
}

export function useGetApiAdminTagsTypeValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.tags>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTagsTypeValueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.tags(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminTagsTypeValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.tags>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTagsTypeValueKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.tags(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiAdminTagsTypeValueKey() {
  return ['api', '/api/admin/tags/{type}/{value}', 'DELETE'] as const
}

export function useDeleteApiAdminTagsTypeValue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.tags>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminTagsTypeValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .tags(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminTagsTypeValueRenameKey() {
  return ['api', '/api/admin/tags/{type}/{value}/rename', 'POST'] as const
}

export function usePostApiAdminTagsTypeValueRename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.tags>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.tags>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminTagsTypeValueRenameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']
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
              ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.tags>>['rename']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .tags(params)(params2)
          .rename.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminTagTypesKey() {
  return ['api', '/api/admin/tag-types'] as const
}

export function useGetApiAdminTagTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['tag-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminTagTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['tag-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminTagTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['tag-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminTagTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['tag-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['tag-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminTagTypesKey() {
  return ['api', '/api/admin/tag-types', 'POST'] as const
}

export function usePostApiAdminTagTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['tag-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['tag-types']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['tag-types']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminTagTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['tag-types']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['tag-types']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['tag-types']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['tag-types']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['tag-types']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['tag-types'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminTagTypesValidateKey() {
  return ['api', '/api/admin/tag-types/validate', 'POST'] as const
}

export function usePostApiAdminTagTypesValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['tag-types']['validate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['tag-types']['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminTagTypesValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['tag-types']['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['tag-types']['validate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['tag-types'].validate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminTagTypesNameKey(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
) {
  return ['api', '/api/admin/tag-types/{name}', params] as const
}

export function useGetApiAdminTagTypesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTagTypesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['tag-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminTagTypesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTagTypesNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['tag-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminTagTypesNameKey() {
  return ['api', '/api/admin/tag-types/{name}', 'PUT'] as const
}

export function usePutApiAdminTagTypesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminTagTypesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['tag-types'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminTagTypesNameKey() {
  return ['api', '/api/admin/tag-types/{name}', 'DELETE'] as const
}

export function useDeleteApiAdminTagTypesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminTagTypesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['tag-types'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminTagTypesNameValuesKey(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/tag-types/{name}/values', params, keyArgs] as const
}

export function useGetApiAdminTagTypesNameValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTagTypesNameValuesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['tag-types'](params).values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminTagTypesNameValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['tag-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTagTypesNameValuesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['tag-types']>['values']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['tag-types'](params).values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminAddonsKey(
  options?: Parameters<typeof client.api.admin.addons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/addons', keyArgs] as const
}

export function useGetApiAdminAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.addons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.addons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.addons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminAddonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.addons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.addons.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.addons.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.addons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminAddonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.addons.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminAddonsKey() {
  return ['api', '/api/admin/addons', 'POST'] as const
}

export function usePostApiAdminAddons<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.addons.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.addons.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.addons.post>[0]
      options?: Parameters<typeof client.api.admin.addons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.admin.addons.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.addons.post>[0]
        options?: Parameters<typeof client.api.admin.addons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.addons.post>[0]
            options?: Parameters<typeof client.api.admin.addons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminAddonsIdKey(params: Parameters<typeof client.api.admin.addons>[0]) {
  return ['api', '/api/admin/addons/{id}', params] as const
}

export function useGetApiAdminAddonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.addons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminAddonsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.addons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminAddonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.addons>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminAddonsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.addons(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminAddonsIdKey() {
  return ['api', '/api/admin/addons/{id}', 'PUT'] as const
}

export function usePutApiAdminAddonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminAddonsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.addons>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.addons(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminAddonsIdKey() {
  return ['api', '/api/admin/addons/{id}', 'DELETE'] as const
}

export function useDeleteApiAdminAddonsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminAddonsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.addons>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.addons(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminAddonsIdEventsKey(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.addons>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/addons/{id}/events', params, keyArgs] as const
}

export function useGetApiAdminAddonsIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.addons>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminAddonsIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.addons(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminAddonsIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.addons>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.addons>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminAddonsIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.addons>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.addons(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminApiTokensKey(
  options?: Parameters<(typeof client.api.admin)['api-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/api-tokens', keyArgs] as const
}

export function useGetApiAdminApiTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['api-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminApiTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['api-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminApiTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['api-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminApiTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['api-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminApiTokensKey() {
  return ['api', '/api/admin/api-tokens', 'POST'] as const
}

export function usePostApiAdminApiTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['api-tokens']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['api-tokens']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminApiTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['api-tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['api-tokens']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['api-tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['api-tokens']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['api-tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['api-tokens'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminApiTokensNameKey(
  params: Parameters<(typeof client.api.admin)['api-tokens']>[0],
) {
  return ['api', '/api/admin/api-tokens/{name}', params] as const
}

export function useGetApiAdminApiTokensName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['api-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminApiTokensNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['api-tokens'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminApiTokensName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['api-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminApiTokensNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['api-tokens'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminApiTokensTokenKey() {
  return ['api', '/api/admin/api-tokens/{token}', 'PUT'] as const
}

export function usePutApiAdminApiTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['api-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminApiTokensTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['api-tokens'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminApiTokensTokenKey() {
  return ['api', '/api/admin/api-tokens/{token}', 'DELETE'] as const
}

export function useDeleteApiAdminApiTokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['api-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminApiTokensTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['api-tokens']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['api-tokens'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminUserAdminInactiveKey() {
  return ['api', '/api/admin/user-admin/inactive'] as const
}

export function useGetApiAdminUserAdminInactive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['inactive']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminInactiveKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'].inactive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUserAdminInactive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['inactive']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminInactiveKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'].inactive.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminUserAdminInactiveDeleteKey() {
  return ['api', '/api/admin/user-admin/inactive/delete', 'POST'] as const
}

export function usePostApiAdminUserAdminInactiveDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUserAdminInactiveDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['user-admin']['inactive']['delete']['post']>[0]
        options?: Parameters<
          (typeof client.api.admin)['user-admin']['inactive']['delete']['post']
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
              (typeof client.api.admin)['user-admin']['inactive']['delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.admin)['user-admin']['inactive']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['user-admin'].inactive.delete.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminUserAdminInactiveDeleteKey() {
  return ['api', '/api/admin/user-admin/inactive/delete', 'DELETE'] as const
}

export function useDeleteApiAdminUserAdminInactiveDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.admin)['user-admin']['inactive']['delete']['delete']>[0]
      options?: Parameters<
        (typeof client.api.admin)['user-admin']['inactive']['delete']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminUserAdminInactiveDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.admin)['user-admin']['inactive']['delete']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.api.admin)['user-admin']['inactive']['delete']['delete']
        >[0]
        options?: Parameters<
          (typeof client.api.admin)['user-admin']['inactive']['delete']['delete']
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
              (typeof client.api.admin)['user-admin']['inactive']['delete']['delete']
            >[0]
            options?: Parameters<
              (typeof client.api.admin)['user-admin']['inactive']['delete']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['user-admin'].inactive.delete.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminUserAdminValidatePasswordKey() {
  return ['api', '/api/admin/user-admin/validate-password', 'POST'] as const
}

export function usePostApiAdminUserAdminValidatePassword<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['user-admin']['validate-password']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['validate-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['user-admin']['validate-password']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['validate-password']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUserAdminValidatePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['validate-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['user-admin']['validate-password']['post']>[0]
        options?: Parameters<
          (typeof client.api.admin)['user-admin']['validate-password']['post']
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
              (typeof client.api.admin)['user-admin']['validate-password']['post']
            >[0]
            options?: Parameters<
              (typeof client.api.admin)['user-admin']['validate-password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['user-admin']['validate-password'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminUserAdminIdChangePasswordKey() {
  return ['api', '/api/admin/user-admin/{id}/change-password', 'POST'] as const
}

export function usePostApiAdminUserAdminIdChangePassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUserAdminIdChangePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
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
              ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['user-admin']>['change-password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['user-admin'](params)[
          'change-password'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminUserAdminResetPasswordKey() {
  return ['api', '/api/admin/user-admin/reset-password', 'POST'] as const
}

export function usePostApiAdminUserAdminResetPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['reset-password']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['user-admin']['reset-password']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['reset-password']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUserAdminResetPasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['reset-password']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['user-admin']['reset-password']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['user-admin']['reset-password']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['user-admin']['reset-password']['post']>[0]
            options?: Parameters<
              (typeof client.api.admin)['user-admin']['reset-password']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['user-admin']['reset-password'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminUserAdminKey() {
  return ['api', '/api/admin/user-admin'] as const
}

export function useGetApiAdminUserAdmin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminUserAdminKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUserAdmin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminUserAdminKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminUserAdminKey() {
  return ['api', '/api/admin/user-admin', 'POST'] as const
}

export function usePostApiAdminUserAdmin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['user-admin']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminUserAdminKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['user-admin']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['user-admin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['user-admin']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['user-admin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['user-admin'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminUserAdminSearchKey(
  options?: Parameters<(typeof client.api.admin)['user-admin']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/user-admin/search', keyArgs] as const
}

export function useGetApiAdminUserAdminSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'].search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUserAdminSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'].search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminUserAdminAccessKey() {
  return ['api', '/api/admin/user-admin/access'] as const
}

export function useGetApiAdminUserAdminAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminAccessKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'].access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUserAdminAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminAccessKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'].access.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminUserAdminAdminCountKey() {
  return ['api', '/api/admin/user-admin/admin-count'] as const
}

export function useGetApiAdminUserAdminAdminCount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['admin-count']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminAdminCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['user-admin']['admin-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUserAdminAdminCount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['user-admin']['admin-count']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminAdminCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['admin-count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['user-admin']['admin-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminUserAdminIdKey(
  params: Parameters<(typeof client.api.admin)['user-admin']>[0],
) {
  return ['api', '/api/admin/user-admin/{id}', params] as const
}

export function useGetApiAdminUserAdminId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminUserAdminId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminUserAdminIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['user-admin'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminUserAdminIdKey() {
  return ['api', '/api/admin/user-admin/{id}', 'PUT'] as const
}

export function usePutApiAdminUserAdminId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminUserAdminIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['user-admin'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminUserAdminIdKey() {
  return ['api', '/api/admin/user-admin/{id}', 'DELETE'] as const
}

export function useDeleteApiAdminUserAdminId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['user-admin']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminUserAdminIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.admin)['user-admin']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['user-admin'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminUserAdminScimUsersKey() {
  return ['api', '/api/admin/user-admin/scim-users', 'DELETE'] as const
}

export function useDeleteApiAdminUserAdminScimUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['user-admin']['scim-users']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['user-admin']['scim-users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[0]
      options?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminUserAdminScimUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['user-admin']['scim-users']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[0]
        options?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[0]
            options?: Parameters<(typeof client.api.admin)['user-admin']['scim-users']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['user-admin']['scim-users'].delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminFeedbackKey() {
  return ['api', '/api/admin/feedback', 'POST'] as const
}

export function usePostApiAdminFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.feedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.feedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.feedback.post>[0]
      options?: Parameters<typeof client.api.admin.feedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.admin.feedback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.feedback.post>[0]
        options?: Parameters<typeof client.api.admin.feedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.feedback.post>[0]
            options?: Parameters<typeof client.api.admin.feedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminFeedbackIdKey() {
  return ['api', '/api/admin/feedback/{id}', 'PUT'] as const
}

export function usePutApiAdminFeedbackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.feedback>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.feedback>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.feedback>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminFeedbackIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.feedback>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.feedback>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.feedback(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdOverviewKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/overview', params] as const
}

export function useGetApiAdminProjectsProjectIdOverview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['overview']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdOverviewKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdOverview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['overview']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdOverviewKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['overview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdDoraKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/dora', params] as const
}

export function useGetApiAdminProjectsProjectIdDora<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['dora']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdDoraKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).dora.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdDora<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['dora']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdDoraKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dora']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).dora.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdApplicationsKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/projects/{projectId}/applications', params, keyArgs] as const
}

export function useGetApiAdminProjectsProjectIdApplications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdApplicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdApplications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdApplicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFlagCreatorsKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/flag-creators', params] as const
}

export function useGetApiAdminProjectsProjectIdFlagCreators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFlagCreatorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          ['flag-creators'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFlagCreators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFlagCreatorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['flag-creators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          ['flag-creators'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdSdksOutdatedKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/sdks/outdated', params] as const
}

export function useGetApiAdminProjectsProjectIdSdksOutdated<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdSdksOutdatedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .sdks.outdated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdSdksOutdated<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdSdksOutdatedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.projects>['sdks']['outdated']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .sdks.outdated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentKey(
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentKey(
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/off',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOff<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['off']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['off']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['off']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['off']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['off']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['off']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['off']['post']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['off']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['off']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .off.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/on',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['on']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['on']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['on']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['on']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['on']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['on']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['on']['post']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['on']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['on']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .on.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/bulk_features/environments/{environment}/on',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['on']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
            >['on']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['on']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['on']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
            >['on']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['on']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['on']['post']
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
                ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
              >['on']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
              >['on']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .bulk_features.environments(params2)
          .on.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/bulk_features/environments/{environment}/off',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOff<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
        >['off']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<
    ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
            >['off']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['off']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['off']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
            >['off']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['off']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
          >['off']['post']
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
                ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
              >['off']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['bulk_features']['environments']
              >['off']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .bulk_features.environments(params2)
          .off.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['strategies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesKey(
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['strategies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesKey(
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['post']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .strategies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .strategies(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .strategies(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
    'PUT',
  ] as const
}

export function usePutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .strategies(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
    'DELETE',
  ] as const
}

export function useDeleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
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
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .strategies(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/{strategyId}',
    'PATCH',
  ] as const
}

export function usePatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
    >['strategies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']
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
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']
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
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.api.admin.projects>['features']
                  >['environments']
                >['strategies']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .strategies(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/strategies/set-sort-order',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['strategies']['set-sort-order']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']['set-sort-order']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['set-sort-order']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['set-sort-order']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['strategies']['set-sort-order']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['set-sort-order']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['strategies']['set-sort-order']['post']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']['set-sort-order']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['strategies']['set-sort-order']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .strategies['set-sort-order'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFeaturesKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['features']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/projects/{projectId}/features', params, keyArgs] as const
}

export function useGetApiAdminProjectsProjectIdFeatures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['features']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFeatures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['features']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesKey() {
  return ['api', '/api/admin/projects/{projectId}/features', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdFeatures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['features']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['features']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdFeaturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['features']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['features']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['features']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['features']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['features']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameCloneKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}/clone', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameClone<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdFeaturesFeatureNameCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFeaturesFeatureNameKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}', params, params2] as const
}

export function useGetApiAdminProjectsProjectIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}', 'PUT'] as const
}

export function usePutApiAdminProjectsProjectIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdFeaturesFeatureNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}', 'DELETE'] as const
}

export function useDeleteApiAdminProjectsProjectIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiAdminProjectsProjectIdFeaturesFeatureNameKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}', 'PATCH'] as const
}

export function usePatchApiAdminProjectsProjectIdFeaturesFeatureName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiAdminProjectsProjectIdFeaturesFeatureNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdStaleKey() {
  return ['api', '/api/admin/projects/{projectId}/stale', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdStale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['stale']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['stale']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdStaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['stale']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['stale']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .stale.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdTagsKey() {
  return ['api', '/api/admin/projects/{projectId}/tags', 'PUT'] as const
}

export function usePutApiAdminProjectsProjectIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['tags']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['tags']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .tags.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesChildDependenciesKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{child}/dependencies', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesChildDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['dependencies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdFeaturesChildDependenciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['dependencies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['post']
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
                ReturnType<typeof client.api.admin.projects>['features']
              >['dependencies']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['dependencies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .dependencies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{child}/dependencies', 'DELETE'] as const
}

export function useDeleteApiAdminProjectsProjectIdFeaturesChildDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['dependencies']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['dependencies']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['dependencies']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['dependencies']['delete']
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
                ReturnType<typeof client.api.admin.projects>['features']
              >['dependencies']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['dependencies']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .dependencies.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{child}/dependencies/{parent}',
    'DELETE',
  ] as const
}

export function useDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesParent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['dependencies']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .dependencies(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFeaturesChildParentsKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{child}/parents',
    params,
    params2,
  ] as const
}

export function useGetApiAdminProjectsProjectIdFeaturesChildParents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesChildParentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .parents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFeaturesChildParents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesChildParentsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parents']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .parents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFeaturesParentParentVariantsKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{parent}/parent-variants',
    params,
    params2,
  ] as const
}

export function useGetApiAdminProjectsProjectIdFeaturesParentParentVariants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['parent-variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['parent-variants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parent-variants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesParentParentVariantsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['parent-variants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          ['parent-variants'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFeaturesParentParentVariants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['parent-variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['parent-variants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['parent-variants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesParentParentVariantsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['parent-variants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          ['parent-variants'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdDependenciesKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/dependencies', params] as const
}

export function useGetApiAdminProjectsProjectIdDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdDependenciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdDependenciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['dependencies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .dependencies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdEnvironmentsKey() {
  return ['api', '/api/admin/projects/{projectId}/environments', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['environments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['environments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['environments']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.projects>['environments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['environments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['environments']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.projects>['environments']['post']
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
              ReturnType<typeof client.api.admin.projects>['environments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['environments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdEnvironmentsEnvironmentKey() {
  return ['api', '/api/admin/projects/{projectId}/environments/{environment}', 'DELETE'] as const
}

export function useDeleteApiAdminProjectsProjectIdEnvironmentsEnvironment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['environments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdEnvironmentsEnvironmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['environments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .environments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/environments/{environment}/default-strategy',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['environments']
        >['default-strategy']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['environments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['environments']
            >['default-strategy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['environments']
          >['default-strategy']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['environments']
          >['default-strategy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['environments']
            >['default-strategy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['environments']
          >['default-strategy']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['environments']
          >['default-strategy']['post']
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
                ReturnType<typeof client.api.admin.projects>['environments']
              >['default-strategy']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['environments']
              >['default-strategy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .environments(params2)
          ['default-strategy'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdHealthReportKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/health-report', params] as const
}

export function useGetApiAdminProjectsProjectIdHealthReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['health-report']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdHealthReportKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          ['health-report'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdHealthReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['health-report']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdHealthReportKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['health-report']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          ['health-report'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['variants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['variants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsKey(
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['variants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['variants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
      >['variants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsKey(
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['variants']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
    'PUT',
  ] as const
}

export function usePutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['variants']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['variants']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['put']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['variants']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['variants']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .variants.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/environments/{environment}/variants',
    'PATCH',
  ] as const
}

export function usePatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
        >['variants']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['variants']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
            >['variants']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
          >['variants']['patch']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['variants']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['environments']
              >['variants']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .environments(params3)
          .variants.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/variants-batch',
    'PUT',
  ] as const
}

export function usePutApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['variants-batch']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['variants-batch']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['variants-batch']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['variants-batch']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['variants-batch']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['variants-batch']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['variants-batch']['put']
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
                ReturnType<typeof client.api.admin.projects>['features']
              >['variants-batch']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['variants-batch']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          ['variants-batch'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdApiTokensKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/api-tokens', params] as const
}

export function useGetApiAdminProjectsProjectIdApiTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdApiTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          ['api-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdApiTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdApiTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          ['api-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdApiTokensKey() {
  return ['api', '/api/admin/projects/{projectId}/api-tokens', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdApiTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdApiTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['api-tokens']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          ['api-tokens'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdApiTokensTokenKey() {
  return ['api', '/api/admin/projects/{projectId}/api-tokens/{token}', 'DELETE'] as const
}

export function useDeleteApiAdminProjectsProjectIdApiTokensToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['api-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdApiTokensTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['api-tokens']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          ['api-tokens'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdDeleteKey() {
  return ['api', '/api/admin/projects/{projectId}/delete', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdReviveKey() {
  return ['api', '/api/admin/projects/{projectId}/revive', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdRevive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['revive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['revive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdReviveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['revive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['revive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .revive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdArchiveValidateKey() {
  return ['api', '/api/admin/projects/{projectId}/archive/validate', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdArchiveValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdArchiveValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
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
              ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['archive']['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .archive.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdArchiveKey() {
  return ['api', '/api/admin/projects/{projectId}/archive', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdInsightsKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/insights', params] as const
}

export function useGetApiAdminProjectsProjectIdInsights<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['insights']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdInsightsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdInsights<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['insights']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdInsightsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['insights']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdStatusKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/status', params] as const
}

export function useGetApiAdminProjectsProjectIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/lifecycle',
    params,
    params2,
  ] as const
}

export function useGetApiAdminProjectsProjectIdFeaturesFeatureNameLifecycle<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .lifecycle.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdFeaturesFeatureNameLifecycle<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['lifecycle']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .lifecycle.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/lifecycle/complete',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['complete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['lifecycle']['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['complete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['lifecycle']['complete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['complete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['complete']['post']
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
                ReturnType<typeof client.api.admin.projects>['features']
              >['lifecycle']['complete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['lifecycle']['complete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .lifecycle.complete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/lifecycle/uncomplete',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncomplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.admin.projects>['features']
        >['lifecycle']['uncomplete']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['lifecycle']['uncomplete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['uncomplete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['uncomplete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['lifecycle']['uncomplete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['uncomplete']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['lifecycle']['uncomplete']['post']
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
                ReturnType<typeof client.api.admin.projects>['features']
              >['lifecycle']['uncomplete']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['lifecycle']['uncomplete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .lifecycle.uncomplete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameLinkKey() {
  return ['api', '/api/admin/projects/{projectId}/features/{featureName}/link', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameLink<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdFeaturesFeatureNameLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .link.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/link/{linkId}',
    'PUT',
  ] as const
}

export function usePutApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .link(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/link/{linkId}',
    'DELETE',
  ] as const
}

export function useDeleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['link']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .link(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdContextKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/projects/{projectId}/context', params, keyArgs] as const
}

export function useGetApiAdminProjectsProjectIdContext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdContextKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdContext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdContextKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).context.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdContextKey() {
  return ['api', '/api/admin/projects/{projectId}/context', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdContext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['context']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['context']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdContextContextFieldKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/context/{contextField}', params, params2] as const
}

export function useGetApiAdminProjectsProjectIdContextContextField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdContextContextFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdContextContextField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdContextContextFieldKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdContextContextFieldKey() {
  return ['api', '/api/admin/projects/{projectId}/context/{contextField}', 'PUT'] as const
}

export function usePutApiAdminProjectsProjectIdContextContextField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdContextContextFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdContextContextFieldKey() {
  return ['api', '/api/admin/projects/{projectId}/context/{contextField}', 'DELETE'] as const
}

export function useDeleteApiAdminProjectsProjectIdContextContextField<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdContextContextFieldKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdContextContextFieldStrategiesKey(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
) {
  return [
    'api',
    '/api/admin/projects/{projectId}/context/{contextField}/strategies',
    params,
    params2,
  ] as const
}

export function useGetApiAdminProjectsProjectIdContextContextFieldStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdContextContextFieldStrategiesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context(params2)
          .strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdContextContextFieldStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdContextContextFieldStrategiesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['strategies']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context(params2)
          .strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdContextContextFieldLegalValuesKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/context/{contextField}/legal-values',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdContextContextFieldLegalValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['context']
            >['legal-values']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['context']
          >['legal-values']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['context']
          >['legal-values']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdContextContextFieldLegalValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['context']
            >['legal-values']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['context']
          >['legal-values']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['context']
          >['legal-values']['post']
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
                ReturnType<typeof client.api.admin.projects>['context']
              >['legal-values']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['context']
              >['legal-values']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context(params2)
          ['legal-values'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/context/{contextField}/legal-values/{legalValue}',
    'DELETE',
  ] as const
}

export function useDeleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['context']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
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
            ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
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
                ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.admin.projects>['context']>['legal-values']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context(params2)
          ['legal-values'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdContextValidateKey() {
  return ['api', '/api/admin/projects/{projectId}/context/validate', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdContextValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['context']['validate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']['validate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdContextValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.admin.projects>['context']['validate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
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
              ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['context']['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .context.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminProjectsProjectIdAddonsKey(
  params: Parameters<typeof client.api.admin.projects>[0],
) {
  return ['api', '/api/admin/projects/{projectId}/addons', params] as const
}

export function useGetApiAdminProjectsProjectIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdAddonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminProjectsProjectIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminProjectsProjectIdAddonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.projects(params).addons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdAddonsKey() {
  return ['api', '/api/admin/projects/{projectId}/addons', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdAddons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdAddonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.projects>['addons']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .addons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiAdminProjectsProjectIdAddonsIdKey() {
  return ['api', '/api/admin/projects/{projectId}/addons/{id}', 'PUT'] as const
}

export function usePutApiAdminProjectsProjectIdAddonsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['addons']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminProjectsProjectIdAddonsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']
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
              ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.admin.projects>['addons']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .addons(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminLifecycleCountKey() {
  return ['api', '/api/admin/lifecycle/count'] as const
}

export function useGetApiAdminLifecycleCount<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.lifecycle.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminLifecycleCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.lifecycle.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminLifecycleCount<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.lifecycle.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminLifecycleCountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.lifecycle.count.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.lifecycle.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminPersonalDashboardKey() {
  return ['api', '/api/admin/personal-dashboard'] as const
}

export function useGetApiAdminPersonalDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['personal-dashboard']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminPersonalDashboardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['personal-dashboard'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminPersonalDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['personal-dashboard']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminPersonalDashboardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['personal-dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['personal-dashboard'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminPersonalDashboardProjectIdKey(
  params: Parameters<(typeof client.api.admin)['personal-dashboard']>[0],
) {
  return ['api', '/api/admin/personal-dashboard/{projectId}', params] as const
}

export function useGetApiAdminPersonalDashboardProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['personal-dashboard']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminPersonalDashboardProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['personal-dashboard'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminPersonalDashboardProjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['personal-dashboard']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminPersonalDashboardProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['personal-dashboard']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['personal-dashboard'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminEnvironmentsKey() {
  return ['api', '/api/admin/environments'] as const
}

export function useGetApiAdminEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEnvironmentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.environments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEnvironmentsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.environments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminEnvironmentsNameKey(
  params: Parameters<typeof client.api.admin.environments>[0],
) {
  return ['api', '/api/admin/environments/{name}', params] as const
}

export function useGetApiAdminEnvironmentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEnvironmentsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminEnvironmentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEnvironmentsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminEnvironmentsProjectProjectIdKey(
  params: Parameters<typeof client.api.admin.environments.project>[0],
) {
  return ['api', '/api/admin/environments/project/{projectId}', params] as const
}

export function useGetApiAdminEnvironmentsProjectProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.environments.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.environments.project>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEnvironmentsProjectProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.environments
          .project(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminEnvironmentsProjectProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.environments.project>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.environments.project>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminEnvironmentsProjectProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments.project>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.environments
          .project(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminEnvironmentsSortOrderKey() {
  return ['api', '/api/admin/environments/sort-order', 'PUT'] as const
}

export function usePutApiAdminEnvironmentsSortOrder<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin.environments)['sort-order']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin.environments)['sort-order']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[0]
      options?: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminEnvironmentsSortOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin.environments)['sort-order']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[0]
        options?: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[0]
            options?: Parameters<(typeof client.api.admin.environments)['sort-order']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.environments['sort-order'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminEnvironmentsNameOnKey() {
  return ['api', '/api/admin/environments/{name}/on', 'POST'] as const
}

export function usePostApiAdminEnvironmentsNameOn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['on']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['on']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminEnvironmentsNameOnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['on']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.environments>['on']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .environments(params)
          .on.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminEnvironmentsNameOffKey() {
  return ['api', '/api/admin/environments/{name}/off', 'POST'] as const
}

export function usePostApiAdminEnvironmentsNameOff<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['off']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['off']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminEnvironmentsNameOffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.environments>['off']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.environments>['off']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .environments(params)
          .off.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminSplashIdKey() {
  return ['api', '/api/admin/splash/{id}', 'POST'] as const
}

export function usePostApiAdminSplashId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.splash>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.splash>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.splash>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminSplashIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.splash>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.splash>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.splash(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminConstraintsValidateKey() {
  return ['api', '/api/admin/constraints/validate', 'POST'] as const
}

export function usePostApiAdminConstraintsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.constraints.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.constraints.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.constraints.validate.post>[0]
      options?: Parameters<typeof client.api.admin.constraints.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminConstraintsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.constraints.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.constraints.validate.post>[0]
        options?: Parameters<typeof client.api.admin.constraints.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.constraints.validate.post>[0]
            options?: Parameters<typeof client.api.admin.constraints.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.constraints.validate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminInviteLinkTokensKey() {
  return ['api', '/api/admin/invite-link/tokens'] as const
}

export function useGetApiAdminInviteLinkTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['invite-link']['tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInviteLinkTokensKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['invite-link'].tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminInviteLinkTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['invite-link']['tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInviteLinkTokensKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['invite-link'].tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminInviteLinkTokensKey() {
  return ['api', '/api/admin/invite-link/tokens', 'POST'] as const
}

export function usePostApiAdminInviteLinkTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminInviteLinkTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['invite-link']['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['invite-link']['tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['invite-link'].tokens.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminInviteLinkTokensTokenKey(
  params: Parameters<(typeof client.api.admin)['invite-link']['tokens']>[0],
) {
  return ['api', '/api/admin/invite-link/tokens/{token}', params] as const
}

export function useGetApiAdminInviteLinkTokensToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['invite-link']['tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInviteLinkTokensTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['invite-link']
          .tokens(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminInviteLinkTokensToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['invite-link']['tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInviteLinkTokensTokenKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['invite-link']
          .tokens(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminInviteLinkTokensTokenKey() {
  return ['api', '/api/admin/invite-link/tokens/{token}', 'PUT'] as const
}

export function usePutApiAdminInviteLinkTokensToken<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.admin)['invite-link']['tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminInviteLinkTokensTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']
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
              ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.admin)['invite-link']['tokens']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['invite-link']
          .tokens(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminInstanceAdminStatisticsCsvKey() {
  return ['api', '/api/admin/instance-admin/statistics/csv'] as const
}

export function useGetApiAdminInstanceAdminStatisticsCsv<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInstanceAdminStatisticsCsvKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['instance-admin'].statistics.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminInstanceAdminStatisticsCsv<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInstanceAdminStatisticsCsvKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['csv']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['instance-admin'].statistics.csv.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminInstanceAdminStatisticsKey() {
  return ['api', '/api/admin/instance-admin/statistics'] as const
}

export function useGetApiAdminInstanceAdminStatistics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['instance-admin']['statistics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInstanceAdminStatisticsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['instance-admin'].statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminInstanceAdminStatistics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['instance-admin']['statistics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminInstanceAdminStatisticsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['instance-admin']['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.admin['instance-admin'].statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/favorites',
    'POST',
  ] as const
}

export function usePostApiAdminProjectsProjectIdFeaturesFeatureNameFavorites<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['favorites']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['favorites']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['post']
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
                ReturnType<typeof client.api.admin.projects>['features']
              >['favorites']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['favorites']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .favorites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesKey() {
  return [
    'api',
    '/api/admin/projects/{projectId}/features/{featureName}/favorites',
    'DELETE',
  ] as const
}

export function useDeleteApiAdminProjectsProjectIdFeaturesFeatureNameFavorites<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.admin.projects>['features']>['favorites']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  params2: Parameters<ReturnType<typeof client.api.admin.projects>['features']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['favorites']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['favorites']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['favorites']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.admin.projects>['features']
            >['favorites']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['favorites']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.admin.projects>['features']
          >['favorites']['delete']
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
                ReturnType<typeof client.api.admin.projects>['features']
              >['favorites']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.admin.projects>['features']
              >['favorites']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .features(params2)
          .favorites.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminProjectsProjectIdFavoritesKey() {
  return ['api', '/api/admin/projects/{projectId}/favorites', 'POST'] as const
}

export function usePostApiAdminProjectsProjectIdFavorites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminProjectsProjectIdFavoritesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['favorites']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .favorites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminProjectsProjectIdFavoritesKey() {
  return ['api', '/api/admin/projects/{projectId}/favorites', 'DELETE'] as const
}

export function useDeleteApiAdminProjectsProjectIdFavorites<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminProjectsProjectIdFavoritesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.projects>['favorites']['delete']>[1]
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
              ReturnType<typeof client.api.admin.projects>['favorites']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.admin.projects>['favorites']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .projects(params)
          .favorites.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAdminSegmentsValidateKey() {
  return ['api', '/api/admin/segments/validate', 'POST'] as const
}

export function usePostApiAdminSegmentsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.segments.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.segments.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.segments.validate.post>[0]
      options?: Parameters<typeof client.api.admin.segments.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminSegmentsValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.segments.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.segments.validate.post>[0]
        options?: Parameters<typeof client.api.admin.segments.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.segments.validate.post>[0]
            options?: Parameters<typeof client.api.admin.segments.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.segments.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminSegmentsStrategiesStrategyIdKey(
  params: Parameters<typeof client.api.admin.segments.strategies>[0],
) {
  return ['api', '/api/admin/segments/strategies/{strategyId}', params] as const
}

export function useGetApiAdminSegmentsStrategiesStrategyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments.strategies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.segments.strategies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSegmentsStrategiesStrategyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.segments
          .strategies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminSegmentsStrategiesStrategyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments.strategies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.segments.strategies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSegmentsStrategiesStrategyIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments.strategies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.segments
          .strategies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminSegmentsStrategiesKey() {
  return ['api', '/api/admin/segments/strategies', 'POST'] as const
}

export function usePostApiAdminSegmentsStrategies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.segments.strategies.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.segments.strategies.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.segments.strategies.post>[0]
      options?: Parameters<typeof client.api.admin.segments.strategies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminSegmentsStrategiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.segments.strategies.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.segments.strategies.post>[0]
        options?: Parameters<typeof client.api.admin.segments.strategies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.segments.strategies.post>[0]
            options?: Parameters<typeof client.api.admin.segments.strategies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.segments.strategies.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminSegmentsIdStrategiesKey(
  params: Parameters<typeof client.api.admin.segments>[0],
) {
  return ['api', '/api/admin/segments/{id}/strategies', params] as const
}

export function useGetApiAdminSegmentsIdStrategies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.segments>['strategies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSegmentsIdStrategiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .segments(params)
          .strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminSegmentsIdStrategies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.segments>['strategies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSegmentsIdStrategiesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['strategies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin
          .segments(params)
          .strategies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminSegmentsIdKey(
  params: Parameters<typeof client.api.admin.segments>[0],
) {
  return ['api', '/api/admin/segments/{id}', params] as const
}

export function useGetApiAdminSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSegmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.admin.segments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSegmentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.segments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiAdminSegmentsIdKey() {
  return ['api', '/api/admin/segments/{id}', 'PUT'] as const
}

export function usePutApiAdminSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiAdminSegmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.segments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.segments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAdminSegmentsIdKey() {
  return ['api', '/api/admin/segments/{id}', 'DELETE'] as const
}

export function useDeleteApiAdminSegmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.admin.segments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAdminSegmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.admin.segments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.admin.segments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin
          .segments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminSegmentsKey() {
  return ['api', '/api/admin/segments'] as const
}

export function useGetApiAdminSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminSegmentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.admin.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.segments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.segments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.segments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiAdminSegmentsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.admin.segments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminSegmentsKey() {
  return ['api', '/api/admin/segments', 'POST'] as const
}

export function usePostApiAdminSegments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.segments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.segments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.segments.post>[0]
      options?: Parameters<typeof client.api.admin.segments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.admin.segments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.segments.post>[0]
        options?: Parameters<typeof client.api.admin.segments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.segments.post>[0]
            options?: Parameters<typeof client.api.admin.segments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.segments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminMaintenanceKey() {
  return ['api', '/api/admin/maintenance'] as const
}

export function useGetApiAdminMaintenance<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.maintenance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.maintenance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.maintenance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMaintenanceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.maintenance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.maintenance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminMaintenance<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.maintenance.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.maintenance.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.maintenance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminMaintenanceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.maintenance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.maintenance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminMaintenanceKey() {
  return ['api', '/api/admin/maintenance', 'POST'] as const
}

export function usePostApiAdminMaintenance<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.maintenance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.admin.maintenance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.admin.maintenance.post>[0]
      options?: Parameters<typeof client.api.admin.maintenance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminMaintenanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.maintenance.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.admin.maintenance.post>[0]
        options?: Parameters<typeof client.api.admin.maintenance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.admin.maintenance.post>[0]
            options?: Parameters<typeof client.api.admin.maintenance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin.maintenance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAdminTelemetrySettingsKey() {
  return ['api', '/api/admin/telemetry/settings'] as const
}

export function useGetApiAdminTelemetrySettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.telemetry.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTelemetrySettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.telemetry.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminTelemetrySettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.telemetry.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminTelemetrySettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.telemetry.settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.telemetry.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminSearchFeaturesKey(
  options?: Parameters<typeof client.api.admin.search.features.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/search/features', keyArgs] as const
}

export function useGetApiAdminSearchFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.search.features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.search.features.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.search.features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSearchFeaturesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.search.features.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.search.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminSearchFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.search.features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.search.features.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.search.features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSearchFeaturesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.search.features.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.search.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminSearchEventsKey(
  options?: Parameters<typeof client.api.admin.search.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/search/events', keyArgs] as const
}

export function useGetApiAdminSearchEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.search.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.search.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.search.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSearchEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.search.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.search.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminSearchEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.admin.search.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.admin.search.events.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.admin.search.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminSearchEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.admin.search.events.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin.search.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiAdminFlagCreatorsKey(
  options?: Parameters<(typeof client.api.admin)['flag-creators']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/admin/flag-creators', keyArgs] as const
}

export function useGetApiAdminFlagCreators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['flag-creators']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminFlagCreatorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['flag-creators'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAdminFlagCreators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.admin)['flag-creators']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAdminFlagCreatorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['flag-creators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.admin['flag-creators'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAdminRecordUiErrorKey() {
  return ['api', '/api/admin/record-ui-error', 'POST'] as const
}

export function usePostApiAdminRecordUiError<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.admin)['record-ui-error']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.admin)['record-ui-error']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[0]
      options?: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAdminRecordUiErrorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.admin)['record-ui-error']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[0]
        options?: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[0]
            options?: Parameters<(typeof client.api.admin)['record-ui-error']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.admin['record-ui-error'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiClientFeaturesFeatureNameKey(
  params: Parameters<typeof client.api.client.features>[0],
) {
  return ['api', '/api/client/features/{featureName}', params] as const
}

export function useGetApiClientFeaturesFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.client.features>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.client.features>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiClientFeaturesFeatureNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.client.features(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClientFeaturesFeatureName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.client.features>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.client.features>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiClientFeaturesFeatureNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.client.features>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.client.features(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiClientFeaturesKey() {
  return ['api', '/api/client/features'] as const
}

export function useGetApiClientFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.client.features.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.client.features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiClientFeaturesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.client.features.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.client.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiClientFeatures<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.features.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.client.features.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.client.features.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiClientFeaturesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.client.features.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.client.features.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiClientMetricsKey() {
  return ['api', '/api/client/metrics', 'POST'] as const
}

export function usePostApiClientMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.metrics.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.client.metrics.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.client.metrics.post>[0]
      options?: Parameters<typeof client.api.client.metrics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClientMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.client.metrics.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.client.metrics.post>[0]
        options?: Parameters<typeof client.api.client.metrics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.client.metrics.post>[0]
            options?: Parameters<typeof client.api.client.metrics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.client.metrics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiClientMetricsBulkKey() {
  return ['api', '/api/client/metrics/bulk', 'POST'] as const
}

export function usePostApiClientMetricsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.metrics.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.client.metrics.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.client.metrics.bulk.post>[0]
      options?: Parameters<typeof client.api.client.metrics.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClientMetricsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.client.metrics.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.client.metrics.bulk.post>[0]
        options?: Parameters<typeof client.api.client.metrics.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.client.metrics.bulk.post>[0]
            options?: Parameters<typeof client.api.client.metrics.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.client.metrics.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiClientRegisterKey() {
  return ['api', '/api/client/register', 'POST'] as const
}

export function usePostApiClientRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.api.client.register.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.client.register.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.client.register.post>[0]
      options?: Parameters<typeof client.api.client.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiClientRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.client.register.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.client.register.post>[0]
        options?: Parameters<typeof client.api.client.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.client.register.post>[0]
            options?: Parameters<typeof client.api.client.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.client.register.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiFrontendKey() {
  return ['api', '/api/frontend'] as const
}

export function useGetApiFrontend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.frontend.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.frontend.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.frontend.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFrontendKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.frontend.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.frontend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiFrontend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.frontend.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.frontend.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.frontend.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiFrontendKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.frontend.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.frontend.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiFrontendKey() {
  return ['api', '/api/frontend', 'POST'] as const
}

export function usePostApiFrontend<
  TError = Exclude<Awaited<ReturnType<typeof client.api.frontend.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.frontend.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.frontend.post>[0]
      options?: Parameters<typeof client.api.frontend.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFrontendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.frontend.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.frontend.post>[0]
        options?: Parameters<typeof client.api.frontend.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.frontend.post>[0]
            options?: Parameters<typeof client.api.frontend.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.frontend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFrontendClientMetricsKey() {
  return ['api', '/api/frontend/client/metrics', 'POST'] as const
}

export function usePostApiFrontendClientMetrics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.frontend.client.metrics.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.frontend.client.metrics.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.frontend.client.metrics.post>[0]
      options?: Parameters<typeof client.api.frontend.client.metrics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFrontendClientMetricsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.frontend.client.metrics.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.frontend.client.metrics.post>[0]
        options?: Parameters<typeof client.api.frontend.client.metrics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.frontend.client.metrics.post>[0]
            options?: Parameters<typeof client.api.frontend.client.metrics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.frontend.client.metrics.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiFrontendClientRegisterKey() {
  return ['api', '/api/frontend/client/register', 'POST'] as const
}

export function usePostApiFrontendClientRegister<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.frontend.client.register.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.frontend.client.register.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.frontend.client.register.post>[0]
      options?: Parameters<typeof client.api.frontend.client.register.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiFrontendClientRegisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.frontend.client.register.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.frontend.client.register.post>[0]
        options?: Parameters<typeof client.api.frontend.client.register.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.frontend.client.register.post>[0]
            options?: Parameters<typeof client.api.frontend.client.register.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.frontend.client.register.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEdgeValidateKey() {
  return ['edge', '/edge/validate', 'POST'] as const
}

export function usePostEdgeValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.edge.validate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.edge.validate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.edge.validate.post>[0]
      options?: Parameters<typeof client.edge.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.edge.validate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.edge.validate.post>[0]
        options?: Parameters<typeof client.edge.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.edge.validate.post>[0]
            options?: Parameters<typeof client.edge.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEdgeIssueTokenKey() {
  return ['edge', '/edge/issue-token', 'POST'] as const
}

export function usePostEdgeIssueToken<
  TError = Exclude<Awaited<ReturnType<(typeof client.edge)['issue-token']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.edge)['issue-token']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.edge)['issue-token']['post']>[0]
      options?: Parameters<(typeof client.edge)['issue-token']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeIssueTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.edge)['issue-token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.edge)['issue-token']['post']>[0]
        options?: Parameters<(typeof client.edge)['issue-token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.edge)['issue-token']['post']>[0]
            options?: Parameters<(typeof client.edge)['issue-token']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge['issue-token'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
