import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getBackupKey() {
  return ['backup'] as const
}

export function getCustomTemplatesKey() {
  return ['custom_templates'] as const
}

export function getDockerKey() {
  return ['docker'] as const
}

export function getEdgeGroupsKey() {
  return ['edge_groups'] as const
}

export function getEdgeJobsKey() {
  return ['edge_jobs'] as const
}

export function getEdgeStacksKey() {
  return ['edge_stacks'] as const
}

export function getEndpointGroupsKey() {
  return ['endpoint_groups'] as const
}

export function getEndpointsKey() {
  return ['endpoints'] as const
}

export function getGitopsKey() {
  return ['gitops'] as const
}

export function getKubernetesKey() {
  return ['kubernetes'] as const
}

export function getLdapKey() {
  return ['ldap'] as const
}

export function getMotdKey() {
  return ['motd'] as const
}

export function getRegistriesKey() {
  return ['registries'] as const
}

export function getResourceControlsKey() {
  return ['resource_controls'] as const
}

export function getRestoreKey() {
  return ['restore'] as const
}

export function getRolesKey() {
  return ['roles'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSslKey() {
  return ['ssl'] as const
}

export function getStacksKey() {
  return ['stacks'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTeamMembershipsKey() {
  return ['team_memberships'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getUploadKey() {
  return ['upload'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getWebsocketKey() {
  return ['websocket'] as const
}

export function getPostAuthKey() {
  return ['auth', '/auth', 'POST'] as const
}

export function usePostAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.post>[0]
      options?: Parameters<typeof client.auth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.post>[0]
        options?: Parameters<typeof client.auth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.post>[0]
            options?: Parameters<typeof client.auth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthLogoutKey() {
  return ['auth', '/auth/logout', 'POST'] as const
}

export function usePostAuthLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.auth.logout.post>[0]
      options?: Parameters<typeof client.auth.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthLogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.auth.logout.post>[0]
        options?: Parameters<typeof client.auth.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.auth.logout.post>[0]
            options?: Parameters<typeof client.auth.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthOauthValidateKey() {
  return ['auth', '/auth/oauth/validate', 'POST'] as const
}

export function usePostAuthOauthValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.oauth.validate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.oauth.validate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.oauth.validate.post>[0]
      options?: Parameters<typeof client.auth.oauth.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthOauthValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.oauth.validate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.oauth.validate.post>[0]
        options?: Parameters<typeof client.auth.oauth.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.oauth.validate.post>[0]
            options?: Parameters<typeof client.auth.oauth.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.oauth.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBackupKey() {
  return ['backup', '/backup', 'POST'] as const
}

export function usePostBackup<
  TError = Exclude<Awaited<ReturnType<typeof client.backup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.backup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.backup.post>[0]
      options?: Parameters<typeof client.backup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBackupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.backup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.backup.post>[0]
        options?: Parameters<typeof client.backup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.backup.post>[0]
            options?: Parameters<typeof client.backup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.backup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomTemplatesKey(
  options: Parameters<typeof client.custom_templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['custom_templates', '/custom_templates', keyArgs] as const
}

export function useGetCustomTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_templates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.custom_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.custom_templates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.custom_templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.custom_templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCustomTemplatesIdKey(params: Parameters<typeof client.custom_templates>[0]) {
  return ['custom_templates', '/custom_templates/{id}', params] as const
}

export function useGetCustomTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.custom_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTemplatesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.custom_templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTemplatesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomTemplatesIdKey() {
  return ['custom_templates', '/custom_templates/{id}', 'PUT'] as const
}

export function usePutCustomTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.custom_templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.custom_templates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomTemplatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.custom_templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.custom_templates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.custom_templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.custom_templates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_templates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCustomTemplatesIdKey() {
  return ['custom_templates', '/custom_templates/{id}', 'DELETE'] as const
}

export function useDeleteCustomTemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCustomTemplatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.custom_templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCustomTemplatesIdFileKey(
  params: Parameters<typeof client.custom_templates>[0],
) {
  return ['custom_templates', '/custom_templates/{id}/file', params] as const
}

export function useGetCustomTemplatesIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.custom_templates>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTemplatesIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_templates(params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCustomTemplatesIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.custom_templates>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCustomTemplatesIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.custom_templates(params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCustomTemplatesIdGitFetchKey() {
  return ['custom_templates', '/custom_templates/{id}/git_fetch', 'PUT'] as const
}

export function usePutCustomTemplatesIdGitFetch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.custom_templates>['git_fetch']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.custom_templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['git_fetch']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[0]
        options?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCustomTemplatesIdGitFetchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.custom_templates>['git_fetch']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[0]
        options?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[0]
            options?: Parameters<ReturnType<typeof client.custom_templates>['git_fetch']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .custom_templates(params)
          .git_fetch.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCustomTemplatesCreateFileKey() {
  return ['custom_templates', '/custom_templates/create/file', 'POST'] as const
}

export function usePostCustomTemplatesCreateFile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.file.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.custom_templates.create.file.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.custom_templates.create.file.post>[0]
      options?: Parameters<typeof client.custom_templates.create.file.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomTemplatesCreateFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.custom_templates.create.file.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.custom_templates.create.file.post>[0]
        options?: Parameters<typeof client.custom_templates.create.file.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.custom_templates.create.file.post>[0]
            options?: Parameters<typeof client.custom_templates.create.file.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_templates.create.file.post(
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

export function getPostCustomTemplatesCreateRepositoryKey() {
  return ['custom_templates', '/custom_templates/create/repository', 'POST'] as const
}

export function usePostCustomTemplatesCreateRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.repository.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.custom_templates.create.repository.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.custom_templates.create.repository.post>[0]
      options?: Parameters<typeof client.custom_templates.create.repository.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomTemplatesCreateRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.custom_templates.create.repository.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.custom_templates.create.repository.post>[0]
        options?: Parameters<typeof client.custom_templates.create.repository.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.custom_templates.create.repository.post>[0]
            options?: Parameters<typeof client.custom_templates.create.repository.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_templates.create.repository.post(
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

export function getPostCustomTemplatesCreateStringKey() {
  return ['custom_templates', '/custom_templates/create/string', 'POST'] as const
}

export function usePostCustomTemplatesCreateString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.custom_templates.create.string.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.custom_templates.create.string.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.custom_templates.create.string.post>[0]
      options?: Parameters<typeof client.custom_templates.create.string.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCustomTemplatesCreateStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.custom_templates.create.string.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.custom_templates.create.string.post>[0]
        options?: Parameters<typeof client.custom_templates.create.string.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.custom_templates.create.string.post>[0]
            options?: Parameters<typeof client.custom_templates.create.string.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.custom_templates.create.string.post(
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

export function getGetDockerEnvironmentIdContainersContainerIdGpusKey(
  params: Parameters<typeof client.docker>[0],
  params2: Parameters<ReturnType<typeof client.docker>['containers']>[0],
) {
  return [
    'docker',
    '/docker/{environmentId}/containers/{containerId}/gpus',
    params,
    params2,
  ] as const
}

export function useGetDockerEnvironmentIdContainersContainerIdGpus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.docker>[0],
  params2: Parameters<ReturnType<typeof client.docker>['containers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerEnvironmentIdContainersContainerIdGpusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .docker(params)
          .containers(params2)
          .gpus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDockerEnvironmentIdContainersContainerIdGpus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.docker>[0],
  params2: Parameters<ReturnType<typeof client.docker>['containers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerEnvironmentIdContainersContainerIdGpusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.docker>['containers']>['gpus']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .docker(params)
          .containers(params2)
          .gpus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDockerEnvironmentIdDashboardKey(params: Parameters<typeof client.docker>[0]) {
  return ['docker', '/docker/{environmentId}/dashboard', params] as const
}

export function useGetDockerEnvironmentIdDashboard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docker>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.docker>['dashboard']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerEnvironmentIdDashboardKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docker(params).dashboard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDockerEnvironmentIdDashboard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docker>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.docker>['dashboard']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerEnvironmentIdDashboardKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docker>['dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docker(params).dashboard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDockerEnvironmentIdImagesKey(
  params: Parameters<typeof client.docker>[0],
  options?: Parameters<ReturnType<typeof client.docker>['images']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['docker', '/docker/{environmentId}/images', params, keyArgs] as const
}

export function useGetDockerEnvironmentIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docker>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.docker>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerEnvironmentIdImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docker(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDockerEnvironmentIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.docker>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.docker>['images']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDockerEnvironmentIdImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.docker>['images']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.docker(params).images.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEdgeGroupsKey() {
  return ['edge_groups', '/edge_groups'] as const
}

export function useGetEdgeGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.edge_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.edge_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeGroupsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.edge_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEdgeGroupsKey() {
  return ['edge_groups', '/edge_groups', 'POST'] as const
}

export function usePostEdgeGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.edge_groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.edge_groups.post>[0]
      options?: Parameters<typeof client.edge_groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.edge_groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.edge_groups.post>[0]
        options?: Parameters<typeof client.edge_groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.edge_groups.post>[0]
            options?: Parameters<typeof client.edge_groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEdgeGroupsIdKey(params: Parameters<typeof client.edge_groups>[0]) {
  return ['edge_groups', '/edge_groups/{id}', params] as const
}

export function useGetEdgeGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeGroupsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeGroupsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEdgeGroupsIdKey() {
  return ['edge_groups', '/edge_groups/{id}', 'PUT'] as const
}

export function usePutEdgeGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.edge_groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.edge_groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEdgeGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.edge_groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.edge_groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.edge_groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.edge_groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEdgeGroupsIdKey() {
  return ['edge_groups', '/edge_groups/{id}', 'DELETE'] as const
}

export function useDeleteEdgeGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEdgeGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.edge_groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEdgeJobsKey() {
  return ['edge_jobs', '/edge_jobs'] as const
}

export function useGetEdgeJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.edge_jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeJobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.edge_jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeJobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.edge_jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEdgeJobsIdKey(params: Parameters<typeof client.edge_jobs>[0]) {
  return ['edge_jobs', '/edge_jobs/{id}', params] as const
}

export function useGetEdgeJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeJobsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeJobsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEdgeJobsIdKey() {
  return ['edge_jobs', '/edge_jobs/{id}', 'PUT'] as const
}

export function usePutEdgeJobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.edge_jobs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.edge_jobs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEdgeJobsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.edge_jobs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.edge_jobs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.edge_jobs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.edge_jobs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_jobs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEdgeJobsIdKey() {
  return ['edge_jobs', '/edge_jobs/{id}', 'DELETE'] as const
}

export function useDeleteEdgeJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEdgeJobsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.edge_jobs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_jobs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEdgeJobsIdFileKey(params: Parameters<typeof client.edge_jobs>[0]) {
  return ['edge_jobs', '/edge_jobs/{id}/file', params] as const
}

export function useGetEdgeJobsIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_jobs>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeJobsIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_jobs(params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeJobsIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_jobs>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeJobsIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_jobs(params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEdgeJobsIdTasksKey(params: Parameters<typeof client.edge_jobs>[0]) {
  return ['edge_jobs', '/edge_jobs/{id}/tasks', params] as const
}

export function useGetEdgeJobsIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_jobs>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeJobsIdTasksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_jobs(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeJobsIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_jobs>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeJobsIdTasksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_jobs(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEdgeJobsIdTasksTaskIDLogsKey(
  params: Parameters<typeof client.edge_jobs>[0],
  params2: Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
) {
  return ['edge_jobs', '/edge_jobs/{id}/tasks/{taskID}/logs', params, params2] as const
}

export function useGetEdgeJobsIdTasksTaskIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  params2: Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeJobsIdTasksTaskIDLogsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .edge_jobs(params)
          .tasks(params2)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeJobsIdTasksTaskIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  params2: Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeJobsIdTasksTaskIDLogsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .edge_jobs(params)
          .tasks(params2)
          .logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEdgeJobsIdTasksTaskIDLogsKey() {
  return ['edge_jobs', '/edge_jobs/{id}/tasks/{taskID}/logs', 'POST'] as const
}

export function usePostEdgeJobsIdTasksTaskIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  params2: Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeJobsIdTasksTaskIDLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']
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
              ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .edge_jobs(params)
          .tasks(params2)
          .logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEdgeJobsIdTasksTaskIDLogsKey() {
  return ['edge_jobs', '/edge_jobs/{id}/tasks/{taskID}/logs', 'DELETE'] as const
}

export function useDeleteEdgeJobsIdTasksTaskIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_jobs>[0],
  params2: Parameters<ReturnType<typeof client.edge_jobs>['tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEdgeJobsIdTasksTaskIDLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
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
              ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.edge_jobs>['tasks']>['logs']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .edge_jobs(params)
          .tasks(params2)
          .logs.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEdgeJobsCreateFileKey() {
  return ['edge_jobs', '/edge_jobs/create/file', 'POST'] as const
}

export function usePostEdgeJobsCreateFile<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.create.file.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.edge_jobs.create.file.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.edge_jobs.create.file.post>[0]
      options?: Parameters<typeof client.edge_jobs.create.file.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeJobsCreateFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.edge_jobs.create.file.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.edge_jobs.create.file.post>[0]
        options?: Parameters<typeof client.edge_jobs.create.file.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.edge_jobs.create.file.post>[0]
            options?: Parameters<typeof client.edge_jobs.create.file.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_jobs.create.file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEdgeJobsCreateStringKey() {
  return ['edge_jobs', '/edge_jobs/create/string', 'POST'] as const
}

export function usePostEdgeJobsCreateString<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_jobs.create.string.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.edge_jobs.create.string.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.edge_jobs.create.string.post>[0]
      options?: Parameters<typeof client.edge_jobs.create.string.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeJobsCreateStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.edge_jobs.create.string.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.edge_jobs.create.string.post>[0]
        options?: Parameters<typeof client.edge_jobs.create.string.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.edge_jobs.create.string.post>[0]
            options?: Parameters<typeof client.edge_jobs.create.string.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_jobs.create.string.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEdgeStacksKey(options?: Parameters<typeof client.edge_stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge_stacks', '/edge_stacks', keyArgs] as const
}

export function useGetEdgeStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_stacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.edge_stacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeStacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_stacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_stacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.edge_stacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeStacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.edge_stacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_stacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEdgeStacksIdKey(params: Parameters<typeof client.edge_stacks>[0]) {
  return ['edge_stacks', '/edge_stacks/{id}', params] as const
}

export function useGetEdgeStacksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_stacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeStacksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_stacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeStacksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_stacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEdgeStacksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_stacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEdgeStacksIdKey() {
  return ['edge_stacks', '/edge_stacks/{id}', 'PUT'] as const
}

export function usePutEdgeStacksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.edge_stacks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.edge_stacks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEdgeStacksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.edge_stacks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.edge_stacks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.edge_stacks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.edge_stacks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_stacks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEdgeStacksIdKey() {
  return ['edge_stacks', '/edge_stacks/{id}', 'DELETE'] as const
}

export function useDeleteEdgeStacksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEdgeStacksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.edge_stacks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_stacks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEdgeStacksIdFileKey(params: Parameters<typeof client.edge_stacks>[0]) {
  return ['edge_stacks', '/edge_stacks/{id}/file', params] as const
}

export function useGetEdgeStacksIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_stacks>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeStacksIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_stacks(params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEdgeStacksIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.edge_stacks>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEdgeStacksIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.edge_stacks(params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEdgeStacksIdStatusKey() {
  return ['edge_stacks', '/edge_stacks/{id}/status', 'PUT'] as const
}

export function usePutEdgeStacksIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.edge_stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEdgeStacksIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.edge_stacks>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.edge_stacks>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_stacks(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEdgeStacksCreateFileKey() {
  return ['edge_stacks', '/edge_stacks/create/file', 'POST'] as const
}

export function usePostEdgeStacksCreateFile<
  TError = Exclude<Awaited<ReturnType<typeof client.edge_stacks.create.file.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.edge_stacks.create.file.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.edge_stacks.create.file.post>[0]
      options?: Parameters<typeof client.edge_stacks.create.file.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeStacksCreateFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.edge_stacks.create.file.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.edge_stacks.create.file.post>[0]
        options?: Parameters<typeof client.edge_stacks.create.file.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.edge_stacks.create.file.post>[0]
            options?: Parameters<typeof client.edge_stacks.create.file.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_stacks.create.file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEdgeStacksCreateRepositoryKey() {
  return ['edge_stacks', '/edge_stacks/create/repository', 'POST'] as const
}

export function usePostEdgeStacksCreateRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.edge_stacks.create.repository.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.edge_stacks.create.repository.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.edge_stacks.create.repository.post>[0]
      options?: Parameters<typeof client.edge_stacks.create.repository.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeStacksCreateRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.edge_stacks.create.repository.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.edge_stacks.create.repository.post>[0]
        options?: Parameters<typeof client.edge_stacks.create.repository.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.edge_stacks.create.repository.post>[0]
            options?: Parameters<typeof client.edge_stacks.create.repository.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_stacks.create.repository.post(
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

export function getPostEdgeStacksCreateStringKey() {
  return ['edge_stacks', '/edge_stacks/create/string', 'POST'] as const
}

export function usePostEdgeStacksCreateString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.edge_stacks.create.string.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.edge_stacks.create.string.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.edge_stacks.create.string.post>[0]
      options?: Parameters<typeof client.edge_stacks.create.string.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEdgeStacksCreateStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.edge_stacks.create.string.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.edge_stacks.create.string.post>[0]
        options?: Parameters<typeof client.edge_stacks.create.string.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.edge_stacks.create.string.post>[0]
            options?: Parameters<typeof client.edge_stacks.create.string.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.edge_stacks.create.string.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointGroupsKey(
  options?: Parameters<typeof client.endpoint_groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint_groups', '/endpoint_groups', keyArgs] as const
}

export function useGetEndpointGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoint_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoint_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint_groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoint_groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.endpoint_groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoint_groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEndpointGroupsKey() {
  return ['endpoint_groups', '/endpoint_groups', 'POST'] as const
}

export function usePostEndpointGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint_groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoint_groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.endpoint_groups.post>[0]
      options?: Parameters<typeof client.endpoint_groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.endpoint_groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.endpoint_groups.post>[0]
        options?: Parameters<typeof client.endpoint_groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.endpoint_groups.post>[0]
            options?: Parameters<typeof client.endpoint_groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoint_groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointGroupsIdKey(
  params: Parameters<typeof client.endpoint_groups>[0],
  options?: Parameters<ReturnType<typeof client.endpoint_groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint_groups', '/endpoint_groups/{id}', params, keyArgs] as const
}

export function useGetEndpointGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoint_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoint_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoint_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoint_groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoint_groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoint_groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEndpointGroupsIdKey() {
  return ['endpoint_groups', '/endpoint_groups/{id}', 'PUT'] as const
}

export function usePutEndpointGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoint_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEndpointGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.endpoint_groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoint_groups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEndpointGroupsIdKey() {
  return ['endpoint_groups', '/endpoint_groups/{id}', 'DELETE'] as const
}

export function useDeleteEndpointGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoint_groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEndpointGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoint_groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.endpoint_groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoint_groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEndpointGroupsIdEndpointsEndpointIdKey() {
  return ['endpoint_groups', '/endpoint_groups/{id}/endpoints/{endpointId}', 'PUT'] as const
}

export function usePutEndpointGroupsIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoint_groups>[0],
  params2: Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEndpointGroupsIdEndpointsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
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
              ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoint_groups(params)
          .endpoints(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEndpointGroupsIdEndpointsEndpointIdKey() {
  return ['endpoint_groups', '/endpoint_groups/{id}/endpoints/{endpointId}', 'DELETE'] as const
}

export function useDeleteEndpointGroupsIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoint_groups>[0],
  params2: Parameters<ReturnType<typeof client.endpoint_groups>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEndpointGroupsIdEndpointsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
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
              ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoint_groups>['endpoints']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoint_groups(params)
          .endpoints(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsKey(options?: Parameters<typeof client.endpoints.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints', keyArgs] as const
}

export function useGetEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.endpoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEndpointsKey() {
  return ['endpoints', '/endpoints', 'POST'] as const
}

export function usePostEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoints.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.endpoints.post>[0]
      options?: Parameters<typeof client.endpoints.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.endpoints.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.endpoints.post>[0]
        options?: Parameters<typeof client.endpoints.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.endpoints.post>[0]
            options?: Parameters<typeof client.endpoints.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEndpointsKey() {
  return ['endpoints', '/endpoints', 'DELETE'] as const
}

export function useDeleteEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoints.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.endpoints.delete>[0]
      options?: Parameters<typeof client.endpoints.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.endpoints.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.endpoints.delete>[0]
        options?: Parameters<typeof client.endpoints.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.endpoints.delete>[0]
            options?: Parameters<typeof client.endpoints.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsIdKey(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints/{id}', params, keyArgs] as const
}

export function useGetEndpointsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEndpointsIdKey() {
  return ['endpoints', '/endpoints/{id}', 'PUT'] as const
}

export function usePutEndpointsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.endpoints>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEndpointsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.endpoints>['put']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEndpointsIdKey() {
  return ['endpoints', '/endpoints/{id}', 'DELETE'] as const
}

export function useDeleteEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEndpointsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.endpoints>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEndpointsIdAssociationKey() {
  return ['endpoints', '/endpoints/{id}/association', 'PUT'] as const
}

export function usePutEndpointsIdAssociation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['association']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['association']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEndpointsIdAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['association']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['association']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          .association.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEndpointsIdDockerV2BrowsePutKey() {
  return ['endpoints', '/endpoints/{id}/docker/v2/browse/put', 'POST'] as const
}

export function usePostEndpointsIdDockerV2BrowsePut<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsIdDockerV2BrowsePutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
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
              ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.endpoints>['docker']['v2']['browse']['put']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          .docker.v2.browse.put.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsIdDockerhubRegistryIdKey(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['dockerhub']>[0],
) {
  return ['endpoints', '/endpoints/{id}/dockerhub/{registryId}', params, params2] as const
}

export function useGetEndpointsIdDockerhubRegistryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['dockerhub']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdDockerhubRegistryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).dockerhub(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsIdDockerhubRegistryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['dockerhub']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdDockerhubRegistryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['dockerhub']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).dockerhub(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEndpointsIdEdgeJobsJobIDLogsKey() {
  return ['endpoints', '/endpoints/{id}/edge/jobs/{jobID}/logs', 'POST'] as const
}

export function usePostEndpointsIdEdgeJobsJobIDLogs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['edge']['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsIdEdgeJobsJobIDLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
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
              ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoints>['edge']['jobs']>['logs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          .edge.jobs(params2)
          .logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsIdEdgeStacksStackIdKey(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['edge']['stacks']>[0],
) {
  return ['endpoints', '/endpoints/{id}/edge/stacks/{stackId}', params, params2] as const
}

export function useGetEndpointsIdEdgeStacksStackId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['edge']['stacks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdEdgeStacksStackIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .endpoints(params)
          .edge.stacks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsIdEdgeStacksStackId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['edge']['stacks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdEdgeStacksStackIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoints>['edge']['stacks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .endpoints(params)
          .edge.stacks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEndpointsIdEdgeStatusKey(params: Parameters<typeof client.endpoints>[0]) {
  return ['endpoints', '/endpoints/{id}/edge/status', params] as const
}

export function useGetEndpointsIdEdgeStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoints>['edge']['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdEdgeStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).edge.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsIdEdgeStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoints>['edge']['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdEdgeStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['edge']['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).edge.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEndpointsIdForceupdateserviceKey() {
  return ['endpoints', '/endpoints/{id}/forceupdateservice', 'PUT'] as const
}

export function usePutEndpointsIdForceupdateservice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEndpointsIdForceupdateserviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.endpoints>['forceupdateservice']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.endpoints>['forceupdateservice']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          .forceupdateservice.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsIdKubernetesHelmKey(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints/{id}/kubernetes/helm', params, keyArgs] as const
}

export function useGetEndpointsIdKubernetesHelm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdKubernetesHelmKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).kubernetes.helm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsIdKubernetesHelm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdKubernetesHelmKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).kubernetes.helm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEndpointsIdKubernetesHelmKey() {
  return ['endpoints', '/endpoints/{id}/kubernetes/helm', 'POST'] as const
}

export function usePostEndpointsIdKubernetesHelm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsIdKubernetesHelmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.endpoints>['kubernetes']['helm']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          .kubernetes.helm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsIdKubernetesHelmReleaseKey(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'endpoints',
    '/endpoints/{id}/kubernetes/helm/{release}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetEndpointsIdKubernetesHelmRelease<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdKubernetesHelmReleaseKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .endpoints(params)
          .kubernetes.helm(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsIdKubernetesHelmRelease<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdKubernetesHelmReleaseKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .endpoints(params)
          .kubernetes.helm(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEndpointsIdKubernetesHelmReleaseKey() {
  return ['endpoints', '/endpoints/{id}/kubernetes/helm/{release}', 'DELETE'] as const
}

export function useDeleteEndpointsIdKubernetesHelmRelease<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEndpointsIdKubernetesHelmReleaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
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
              ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          .kubernetes.helm(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsIdKubernetesHelmReleaseHistoryKey(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'endpoints',
    '/endpoints/{id}/kubernetes/helm/{release}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetEndpointsIdKubernetesHelmReleaseHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdKubernetesHelmReleaseHistoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .endpoints(params)
          .kubernetes.helm(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsIdKubernetesHelmReleaseHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdKubernetesHelmReleaseHistoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['history']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .endpoints(params)
          .kubernetes.helm(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEndpointsIdKubernetesHelmReleaseRollbackKey() {
  return ['endpoints', '/endpoints/{id}/kubernetes/helm/{release}/rollback', 'POST'] as const
}

export function usePostEndpointsIdKubernetesHelmReleaseRollback<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['kubernetes']['helm']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.endpoints>['kubernetes']['helm']
            >['rollback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsIdKubernetesHelmReleaseRollbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.endpoints>['kubernetes']['helm']
            >['rollback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['kubernetes']['helm']>['rollback']['post']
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
                ReturnType<typeof client.endpoints>['kubernetes']['helm']
              >['rollback']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.endpoints>['kubernetes']['helm']
              >['rollback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          .kubernetes.helm(params2)
          .rollback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsIdRegistriesKey(
  params: Parameters<typeof client.endpoints>[0],
  options?: Parameters<ReturnType<typeof client.endpoints>['registries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoints', '/endpoints/{id}/registries', params, keyArgs] as const
}

export function useGetEndpointsIdRegistries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoints>['registries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdRegistriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).registries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsIdRegistries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.endpoints>['registries']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointsIdRegistriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['registries']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints(params).registries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutEndpointsIdRegistriesRegistryIdKey() {
  return ['endpoints', '/endpoints/{id}/registries/{registryId}', 'PUT'] as const
}

export function usePutEndpointsIdRegistriesRegistryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  params2: Parameters<ReturnType<typeof client.endpoints>['registries']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEndpointsIdRegistriesRegistryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']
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
              ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.endpoints>['registries']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          .registries(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEndpointsIdSettingsKey() {
  return ['endpoints', '/endpoints/{id}/settings', 'PUT'] as const
}

export function usePutEndpointsIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEndpointsIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints(params).settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEndpointsIdSnapshotKey() {
  return ['endpoints', '/endpoints/{id}/snapshot', 'POST'] as const
}

export function usePostEndpointsIdSnapshot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['snapshot']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['snapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsIdSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['snapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['snapshot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints(params).snapshot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEndpointsDeleteKey() {
  return ['endpoints', '/endpoints/delete', 'POST'] as const
}

export function usePostEndpointsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoints.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.endpoints.delete.post>[0]
      options?: Parameters<typeof client.endpoints.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.endpoints.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.endpoints.delete.post>[0]
        options?: Parameters<typeof client.endpoints.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.endpoints.delete.post>[0]
            options?: Parameters<typeof client.endpoints.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEndpointsGlobalKeyKey() {
  return ['endpoints', '/endpoints/global-key', 'POST'] as const
}

export function usePostEndpointsGlobalKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.endpoints)['global-key']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.endpoints)['global-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.endpoints)['global-key']['post']>[0]
      options?: Parameters<(typeof client.endpoints)['global-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsGlobalKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.endpoints)['global-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.endpoints)['global-key']['post']>[0]
        options?: Parameters<(typeof client.endpoints)['global-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.endpoints)['global-key']['post']>[0]
            options?: Parameters<(typeof client.endpoints)['global-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints['global-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutEndpointsRelationsKey() {
  return ['endpoints', '/endpoints/relations', 'PUT'] as const
}

export function usePutEndpointsRelations<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.relations.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoints.relations.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.endpoints.relations.put>[0]
      options?: Parameters<typeof client.endpoints.relations.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutEndpointsRelationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.endpoints.relations.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.endpoints.relations.put>[0]
        options?: Parameters<typeof client.endpoints.relations.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.endpoints.relations.put>[0]
            options?: Parameters<typeof client.endpoints.relations.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints.relations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEndpointsSnapshotKey() {
  return ['endpoints', '/endpoints/snapshot', 'POST'] as const
}

export function usePostEndpointsSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.snapshot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoints.snapshot.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.endpoints.snapshot.post>[0]
      options?: Parameters<typeof client.endpoints.snapshot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.endpoints.snapshot.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.endpoints.snapshot.post>[0]
        options?: Parameters<typeof client.endpoints.snapshot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.endpoints.snapshot.post>[0]
            options?: Parameters<typeof client.endpoints.snapshot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.endpoints.snapshot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointsSummaryKey() {
  return ['endpoints', '/endpoints/summary'] as const
}

export function useGetEndpointsSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoints.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoints.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEndpointsSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.endpoints.summary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpointsSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoints.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoints.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoints.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEndpointsSummaryKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.endpoints.summary.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoints.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGitopsRepoFilePreviewKey() {
  return ['gitops', '/gitops/repo/file/preview', 'POST'] as const
}

export function usePostGitopsRepoFilePreview<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.repo.file.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gitops.repo.file.preview.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gitops.repo.file.preview.post>[0]
      options?: Parameters<typeof client.gitops.repo.file.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGitopsRepoFilePreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.gitops.repo.file.preview.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gitops.repo.file.preview.post>[0]
        options?: Parameters<typeof client.gitops.repo.file.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gitops.repo.file.preview.post>[0]
            options?: Parameters<typeof client.gitops.repo.file.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gitops.repo.file.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGitopsSourcesKey(options?: Parameters<typeof client.gitops.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gitops', '/gitops/sources', keyArgs] as const
}

export function useGetGitopsSources<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gitops.sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsSourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGitopsSources<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gitops.sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsSourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.gitops.sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGitopsSourcesIdKey(params: Parameters<typeof client.gitops.sources>[0]) {
  return ['gitops', '/gitops/sources/{id}', params] as const
}

export function useGetGitopsSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gitops.sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsSourcesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGitopsSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gitops.sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsSourcesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGitopsSourcesIdKey() {
  return ['gitops', '/gitops/sources/{id}', 'PUT'] as const
}

export function usePutGitopsSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gitops.sources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.gitops.sources>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGitopsSourcesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gitops.sources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.gitops.sources>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gitops.sources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.gitops.sources>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gitops.sources(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGitopsSourcesIdKey() {
  return ['gitops', '/gitops/sources/{id}', 'DELETE'] as const
}

export function useDeleteGitopsSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGitopsSourcesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.gitops.sources>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gitops.sources(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutGitopsSourcesIdAccessKey() {
  return ['gitops', '/gitops/sources/{id}/access', 'PUT'] as const
}

export function usePutGitopsSourcesIdAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['access']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['access']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[0]
        options?: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGitopsSourcesIdAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['access']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[0]
        options?: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[0]
            options?: Parameters<ReturnType<typeof client.gitops.sources>['access']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gitops
          .sources(params)
          .access.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGitopsSourcesIdTestKey() {
  return ['gitops', '/gitops/sources/{id}/test', 'POST'] as const
}

export function usePostGitopsSourcesIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['test']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGitopsSourcesIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[0]
            options?: Parameters<ReturnType<typeof client.gitops.sources>['test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.gitops.sources(params).test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGitopsSourcesIdWorkflowsKey(
  params: Parameters<typeof client.gitops.sources>[0],
) {
  return ['gitops', '/gitops/sources/{id}/workflows', params] as const
}

export function useGetGitopsSourcesIdWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gitops.sources>['workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsSourcesIdWorkflowsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.sources(params).workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGitopsSourcesIdWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gitops.sources>['workflows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsSourcesIdWorkflowsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.sources>['workflows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.sources(params).workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGitopsSourcesGitKey() {
  return ['gitops', '/gitops/sources/git', 'POST'] as const
}

export function usePostGitopsSourcesGit<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.git.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.git.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gitops.sources.git.post>[0]
      options?: Parameters<typeof client.gitops.sources.git.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGitopsSourcesGitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.gitops.sources.git.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gitops.sources.git.post>[0]
        options?: Parameters<typeof client.gitops.sources.git.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gitops.sources.git.post>[0]
            options?: Parameters<typeof client.gitops.sources.git.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gitops.sources.git.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGitopsSourcesSummaryKey() {
  return ['gitops', '/gitops/sources/summary'] as const
}

export function useGetGitopsSourcesSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gitops.sources.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsSourcesSummaryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gitops.sources.summary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.sources.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGitopsSourcesSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.summary.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gitops.sources.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsSourcesSummaryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gitops.sources.summary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.sources.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGitopsSourcesTestKey() {
  return ['gitops', '/gitops/sources/test', 'POST'] as const
}

export function usePostGitopsSourcesTest<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.sources.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.gitops.sources.test.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.gitops.sources.test.post>[0]
      options?: Parameters<typeof client.gitops.sources.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGitopsSourcesTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.gitops.sources.test.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.gitops.sources.test.post>[0]
        options?: Parameters<typeof client.gitops.sources.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.gitops.sources.test.post>[0]
            options?: Parameters<typeof client.gitops.sources.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.gitops.sources.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGitopsWorkflowsKey(
  options?: Parameters<typeof client.gitops.workflows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gitops', '/gitops/workflows', keyArgs] as const
}

export function useGetGitopsWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gitops.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGitopsWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gitops.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.gitops.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGitopsWorkflowsIdKey(params: Parameters<typeof client.gitops.workflows>[0]) {
  return ['gitops', '/gitops/workflows/{id}', params] as const
}

export function useGetGitopsWorkflowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gitops.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsWorkflowsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGitopsWorkflowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.gitops.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.gitops.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsWorkflowsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.gitops.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGitopsWorkflowsSummaryKey() {
  return ['gitops', '/gitops/workflows/summary'] as const
}

export function useGetGitopsWorkflowsSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gitops.workflows.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsWorkflowsSummaryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.workflows.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGitopsWorkflowsSummary<
  TError = Exclude<Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.gitops.workflows.summary.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGitopsWorkflowsSummaryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.gitops.workflows.summary.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.gitops.workflows.summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdApplicationsKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/applications', params, keyArgs] as const
}

export function useGetKubernetesIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.kubernetes>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdApplicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdApplications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.kubernetes>['applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdApplicationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdApplicationsCountKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/applications/count', params] as const
}

export function useGetKubernetesIdApplicationsCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['applications']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdApplicationsCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .applications.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdApplicationsCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['applications']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdApplicationsCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['applications']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .applications.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdClusterRoleBindingsDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/cluster_role_bindings/delete', 'POST'] as const
}

export function usePostKubernetesIdClusterRoleBindingsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdClusterRoleBindingsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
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
              ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['cluster_role_bindings']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .cluster_role_bindings.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKubernetesIdClusterRolesDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/cluster_roles/delete', 'POST'] as const
}

export function usePostKubernetesIdClusterRolesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdClusterRolesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']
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
              ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['cluster_roles']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .cluster_roles.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdClusterrolebindingsKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/clusterrolebindings', params] as const
}

export function useGetKubernetesIdClusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdClusterrolebindingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .clusterrolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdClusterrolebindings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdClusterrolebindingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterrolebindings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .clusterrolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdClusterrolesKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/clusterroles', params] as const
}

export function useGetKubernetesIdClusterroles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['clusterroles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdClusterrolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).clusterroles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdClusterroles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['clusterroles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdClusterrolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['clusterroles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).clusterroles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdConfigmapsKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/configmaps', params, keyArgs] as const
}

export function useGetKubernetesIdConfigmaps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdConfigmapsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdConfigmaps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdConfigmapsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).configmaps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdConfigmapsCountKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/configmaps/count', params] as const
}

export function useGetKubernetesIdConfigmapsCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdConfigmapsCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).configmaps.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdConfigmapsCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdConfigmapsCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['configmaps']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).configmaps.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdCronJobsKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/cron_jobs', params] as const
}

export function useGetKubernetesIdCronJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdCronJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).cron_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdCronJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdCronJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).cron_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdCronJobsDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/cron_jobs/delete', 'POST'] as const
}

export function usePostKubernetesIdCronJobsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdCronJobsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['cron_jobs']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .cron_jobs.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdDashboardKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/dashboard', params] as const
}

export function useGetKubernetesIdDashboard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['dashboard']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdDashboardKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).dashboard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdDashboard<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['dashboard']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdDashboardKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).dashboard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdDeploymentsKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/deployments', params, keyArgs] as const
}

export function useGetKubernetesIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdDescribeKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['describe']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/describe', params, keyArgs] as const
}

export function useGetKubernetesIdDescribe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.kubernetes>['describe']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdDescribeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).describe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdDescribe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.kubernetes>['describe']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdDescribeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['describe']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).describe.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdEventsKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/events', params, keyArgs] as const
}

export function useGetKubernetesIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdIngressclassesKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/ingressclasses', params] as const
}

export function useGetKubernetesIdIngressclasses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdIngressclassesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).ingressclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdIngressclasses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdIngressclassesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingressclasses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).ingressclasses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdIngresscontrollersKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/ingresscontrollers', params, keyArgs] as const
}

export function useGetKubernetesIdIngresscontrollers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdIngresscontrollersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .ingresscontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdIngresscontrollers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdIngresscontrollersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .ingresscontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdIngresscontrollersKey() {
  return ['kubernetes', '/kubernetes/{id}/ingresscontrollers', 'PUT'] as const
}

export function usePutKubernetesIdIngresscontrollers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdIngresscontrollersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['ingresscontrollers']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .ingresscontrollers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdIngressesKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/ingresses', params, keyArgs] as const
}

export function useGetKubernetesIdIngresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdIngressesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdIngresses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdIngressesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdIngressesCountKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/ingresses/count', params] as const
}

export function useGetKubernetesIdIngressesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdIngressesCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).ingresses.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdIngressesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdIngressesCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).ingresses.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdIngressesDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/ingresses/delete', 'POST'] as const
}

export function usePostKubernetesIdIngressesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdIngressesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['ingresses']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .ingresses.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdJobsKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/jobs', params, keyArgs] as const
}

export function useGetKubernetesIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdJobsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdJobsDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/jobs/delete', 'POST'] as const
}

export function usePostKubernetesIdJobsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdJobsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['jobs']['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .jobs.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKubernetesIdManifestsDryRunKey() {
  return ['kubernetes', '/kubernetes/{id}/manifests/dry_run', 'POST'] as const
}

export function usePostKubernetesIdManifestsDryRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdManifestsDryRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']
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
              ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['manifests']['dry_run']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .manifests.dry_run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdMaxResourceLimitsKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/max_resource_limits', params] as const
}

export function useGetKubernetesIdMaxResourceLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMaxResourceLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .max_resource_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdMaxResourceLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMaxResourceLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['max_resource_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .max_resource_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdMetricsApplicationsResourcesKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<
    ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/metrics/applications_resources', params, keyArgs] as const
}

export function useGetKubernetesIdMetricsApplicationsResources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsApplicationsResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .metrics.applications_resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdMetricsApplicationsResources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsApplicationsResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['metrics']['applications_resources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .metrics.applications_resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdMetricsNodesKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/metrics/nodes', params] as const
}

export function useGetKubernetesIdMetricsNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsNodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).metrics.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdMetricsNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsNodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).metrics.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdMetricsNodesNameKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/metrics/nodes/{name}', params, params2] as const
}

export function useGetKubernetesIdMetricsNodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsNodesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .metrics.nodes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdMetricsNodesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['nodes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsNodesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['nodes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .metrics.nodes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdMetricsPodsNamespaceNameKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/metrics/pods/{namespace}/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetKubernetesIdMetricsPodsNamespaceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsPodsNamespaceNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .metrics.pods(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdMetricsPodsNamespaceName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsPodsNamespaceNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .metrics.pods(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdMetricsPodsNamespaceNamespaceKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/metrics/pods/namespace/{namespace}',
    params,
    params2,
  ] as const
}

export function useGetKubernetesIdMetricsPodsNamespaceNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsPodsNamespaceNamespaceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .metrics.pods.namespace(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdMetricsPodsNamespaceNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdMetricsPodsNamespaceNamespaceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['metrics']['pods']['namespace']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .metrics.pods.namespace(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/namespaces', params, keyArgs] as const
}

export function useGetKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).namespaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces', 'PUT'] as const
}

export function usePutKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKubernetesIdNamespacesKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces', 'POST'] as const
}

export function usePostKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNamespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKubernetesIdNamespacesKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces', 'DELETE'] as const
}

export function useDeleteKubernetesIdNamespaces<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKubernetesIdNamespacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}', 'PUT'] as const
}

export function usePutKubernetesIdNamespacesNamespace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesNamespaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKubernetesIdNamespacesNamespaceConfigmapsKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/configmaps', 'POST'] as const
}

export function usePostKubernetesIdNamespacesNamespaceConfigmaps<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNamespacesNamespaceConfigmapsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .configmaps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceConfigmapsConfigmapKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceConfigmapsConfigmapKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .configmaps(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceConfigmapsConfigmapKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .configmaps(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceConfigmapsConfigmapKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    'PUT',
  ] as const
}

export function usePutKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesNamespaceConfigmapsConfigmapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .configmaps(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/configmaps/{configmap}',
    'DELETE',
  ] as const
}

export function useDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmap<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKubernetesIdNamespacesNamespaceConfigmapsConfigmapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['configmaps']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .configmaps(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceDeploymentsKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceDeploymentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceDeploymentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdNamespacesNamespaceDeploymentsKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/deployments', 'POST'] as const
}

export function usePostKubernetesIdNamespacesNamespaceDeployments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNamespacesNamespaceDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceDeploymentsNameKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceDeploymentsNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceDeploymentsNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceDeploymentsNameKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    'PUT',
  ] as const
}

export function usePutKubernetesIdNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesNamespaceDeploymentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKubernetesIdNamespacesNamespaceDeploymentsNameKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    'DELETE',
  ] as const
}

export function useDeleteKubernetesIdNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKubernetesIdNamespacesNamespaceDeploymentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchKubernetesIdNamespacesNamespaceDeploymentsNameKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}',
    'PATCH',
  ] as const
}

export function usePatchKubernetesIdNamespacesNamespaceDeploymentsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchKubernetesIdNamespacesNamespaceDeploymentsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKubernetesIdNamespacesNamespaceDeploymentsNameRollbackKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}/rollback',
    'POST',
  ] as const
}

export function usePostKubernetesIdNamespacesNamespaceDeploymentsNameRollback<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['rollback']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
            >['rollback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['rollback']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['rollback']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNamespacesNamespaceDeploymentsNameRollbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
            >['rollback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['rollback']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['rollback']['post']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['rollback']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['rollback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments(params3)
          .rollback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceDeploymentsNameScaleKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/deployments/{name}/scale',
    'PUT',
  ] as const
}

export function usePutKubernetesIdNamespacesNamespaceDeploymentsNameScale<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
        >['scale']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['scale']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesNamespaceDeploymentsNameScaleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
            >['scale']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['scale']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
          >['scale']['put']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['scale']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['deployments']
              >['scale']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .deployments(params3)
          .scale.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceEventsKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/events',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceEventsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceEventsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceIngresscontrollersKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresscontrollers',
    params,
    params2,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceIngresscontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['ingresscontrollers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceIngresscontrollersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['ingresscontrollers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .ingresscontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceIngresscontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['ingresscontrollers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceIngresscontrollersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['ingresscontrollers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .ingresscontrollers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceIngresscontrollersKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresscontrollers',
    'PUT',
  ] as const
}

export function usePutKubernetesIdNamespacesNamespaceIngresscontrollers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresscontrollers']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['ingresscontrollers']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['ingresscontrollers']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['ingresscontrollers']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesNamespaceIngresscontrollersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['ingresscontrollers']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['ingresscontrollers']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['ingresscontrollers']['put']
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
                ReturnType<typeof client.kubernetes>['namespaces']
              >['ingresscontrollers']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['ingresscontrollers']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .ingresscontrollers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceIngressesKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresses',
    params,
    params2,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceIngressesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceIngressesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .ingresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceIngressesKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/ingresses', 'PUT'] as const
}

export function usePutKubernetesIdNamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesNamespaceIngressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .ingresses.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKubernetesIdNamespacesNamespaceIngressesKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/ingresses', 'POST'] as const
}

export function usePostKubernetesIdNamespacesNamespaceIngresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNamespacesNamespaceIngressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .ingresses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceIngressesIngressKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/ingresses/{ingress}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceIngressesIngress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceIngressesIngressKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .ingresses(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceIngressesIngress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceIngressesIngressKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['ingresses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .ingresses(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespacePersistentVolumeClaimsKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims',
    params,
    params2,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespacePersistentVolumeClaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['persistent_volume_claims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.kubernetes>['namespaces']
      >['persistent_volume_claims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespacePersistentVolumeClaimsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['persistent_volume_claims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .persistent_volume_claims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespacePersistentVolumeClaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['persistent_volume_claims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.kubernetes>['namespaces']
      >['persistent_volume_claims']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespacePersistentVolumeClaimsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['persistent_volume_claims']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .persistent_volume_claims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdNamespacesNamespacePersistentVolumeClaimsKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims',
    'POST',
  ] as const
}

export function usePostKubernetesIdNamespacesNamespacePersistentVolumeClaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.kubernetes>['namespaces']
        >['persistent_volume_claims']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['persistent_volume_claims']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['persistent_volume_claims']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['persistent_volume_claims']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNamespacesNamespacePersistentVolumeClaimsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.kubernetes>['namespaces']
            >['persistent_volume_claims']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['persistent_volume_claims']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.kubernetes>['namespaces']
          >['persistent_volume_claims']['post']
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
                ReturnType<typeof client.kubernetes>['namespaces']
              >['persistent_volume_claims']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['persistent_volume_claims']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .persistent_volume_claims.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/persistent_volume_claims/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespacePersistentVolumeClaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['persistent_volume_claims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameKey(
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
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['persistent_volume_claims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .persistent_volume_claims(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespacePersistentVolumeClaimsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['persistent_volume_claims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['persistent_volume_claims']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespacePersistentVolumeClaimsNameKey(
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
              ReturnType<
                ReturnType<typeof client.kubernetes>['namespaces']
              >['persistent_volume_claims']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .persistent_volume_claims(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespacePodsKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/pods',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespacePods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespacePodsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespacePods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespacePodsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteKubernetesIdNamespacesNamespacePodsNameKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/pods/{name}', 'DELETE'] as const
}

export function useDeleteKubernetesIdNamespacesNamespacePodsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKubernetesIdNamespacesNamespacePodsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .pods(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespacePodsNameLogKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>['log']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/pods/{name}/log',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespacePodsNameLog<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['log']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
            >['log']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
      >['log']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespacePodsNameLogKey(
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
            >['log']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .pods(params3)
          .log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespacePodsNameLog<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['log']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
            >['log']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
      >['log']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespacePodsNameLogKey(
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
            >['log']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .pods(params3)
          .log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdNamespacesNamespacePodsNameRestartKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/pods/{name}/restart',
    'POST',
  ] as const
}

export function usePostKubernetesIdNamespacesNamespacePodsNameRestart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
        >['restart']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
            >['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['restart']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNamespacesNamespacePodsNameRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
            >['restart']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['restart']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
          >['restart']['post']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
              >['restart']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['pods']
              >['restart']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .pods(params3)
          .restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceReplicasetsKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/replicasets',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceReplicasetsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceReplicasets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceReplicasetsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['replicasets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .replicasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceResourceQuotasKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/resource_quotas',
    params,
    params2,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceResourceQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceResourceQuotasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .resource_quotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceResourceQuotas<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceResourceQuotasKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['resource_quotas']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .resource_quotas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdNamespacesNamespaceSecretsKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/secrets', 'POST'] as const
}

export function usePostKubernetesIdNamespacesNamespaceSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNamespacesNamespaceSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .secrets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceSecretsSecretKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceSecretsSecret<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceSecretsSecretKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .secrets(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceSecretsSecret<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceSecretsSecretKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .secrets(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceSecretsSecretKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}', 'PUT'] as const
}

export function usePutKubernetesIdNamespacesNamespaceSecretsSecret<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesNamespaceSecretsSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .secrets(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKubernetesIdNamespacesNamespaceSecretsSecretKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/secrets/{secret}',
    'DELETE',
  ] as const
}

export function useDeleteKubernetesIdNamespacesNamespaceSecretsSecret<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKubernetesIdNamespacesNamespaceSecretsSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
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
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['secrets']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .secrets(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceServiceAccountsNameKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
  >[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/service_accounts/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceServiceAccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceServiceAccountsNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .service_accounts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceServiceAccountsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceServiceAccountsNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .service_accounts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsKey() {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/service_accounts/{name}/image_pull_secrets',
    'PUT',
  ] as const
}

export function usePutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
        >['image_pull_secrets']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
            >['image_pull_secrets']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
          >['image_pull_secrets']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
          >['image_pull_secrets']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutKubernetesIdNamespacesNamespaceServiceAccountsNameImagePullSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
            >['image_pull_secrets']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
          >['image_pull_secrets']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
          >['image_pull_secrets']['put']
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
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
              >['image_pull_secrets']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['service_accounts']
              >['image_pull_secrets']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .service_accounts(params3)
          .image_pull_secrets.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceServicesKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/services',
    params,
    params2,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceServicesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceServicesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceServicesKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/services', 'PUT'] as const
}

export function usePutKubernetesIdNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesNamespaceServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .services.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKubernetesIdNamespacesNamespaceServicesKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/services', 'POST'] as const
}

export function usePostKubernetesIdNamespacesNamespaceServices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNamespacesNamespaceServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['services']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .services.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKubernetesIdNamespacesNamespaceSystemKey() {
  return ['kubernetes', '/kubernetes/{id}/namespaces/{namespace}/system', 'PUT'] as const
}

export function usePutKubernetesIdNamespacesNamespaceSystem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdNamespacesNamespaceSystemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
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
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['system']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .system.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesNamespaceVolumesKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'kubernetes',
    '/kubernetes/{id}/namespaces/{namespace}/volumes',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetKubernetesIdNamespacesNamespaceVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceVolumesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesNamespaceVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['namespaces']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesNamespaceVolumesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['namespaces']>['volumes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .namespaces(params2)
          .volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdNamespacesCountKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/namespaces/count', params] as const
}

export function useGetKubernetesIdNamespacesCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).namespaces.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNamespacesCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNamespacesCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['namespaces']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).namespaces.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdNodesKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/nodes', params] as const
}

export function useGetKubernetesIdNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['nodes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNodesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdNodesNameDrainKey() {
  return ['kubernetes', '/kubernetes/{id}/nodes/{name}/drain', 'POST'] as const
}

export function usePostKubernetesIdNodesNameDrain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['nodes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdNodesNameDrainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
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
              ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['nodes']>['drain']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .nodes(params2)
          .drain.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdNodesLimitsKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/nodes_limits', params] as const
}

export function useGetKubernetesIdNodesLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNodesLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).nodes_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdNodesLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdNodesLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['nodes_limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).nodes_limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdPersistentVolumeClaimsKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/persistent_volume_claims', params] as const
}

export function useGetKubernetesIdPersistentVolumeClaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdPersistentVolumeClaimsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volume_claims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdPersistentVolumeClaims<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdPersistentVolumeClaimsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volume_claims.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdPersistentVolumeClaimsDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/persistent_volume_claims/delete', 'POST'] as const
}

export function usePostKubernetesIdPersistentVolumeClaimsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdPersistentVolumeClaimsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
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
              ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volume_claims']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volume_claims.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKubernetesIdPersistentVolumeClaimsResizeKey() {
  return ['kubernetes', '/kubernetes/{id}/persistent_volume_claims/resize', 'PUT'] as const
}

export function usePutKubernetesIdPersistentVolumeClaimsResize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdPersistentVolumeClaimsResizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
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
              ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volume_claims']['resize']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volume_claims.resize.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdPersistentVolumesKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/persistent_volumes', params] as const
}

export function useGetKubernetesIdPersistentVolumes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdPersistentVolumesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdPersistentVolumes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdPersistentVolumesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdPersistentVolumesNameKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/persistent_volumes/{name}', params, params2] as const
}

export function useGetKubernetesIdPersistentVolumesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdPersistentVolumesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volumes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdPersistentVolumesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['persistent_volumes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdPersistentVolumesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volumes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdPersistentVolumesDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/persistent_volumes/delete', 'POST'] as const
}

export function usePostKubernetesIdPersistentVolumesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdPersistentVolumesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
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
              ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volumes']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volumes.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKubernetesIdPersistentVolumesReclaimPolicyKey() {
  return ['kubernetes', '/kubernetes/{id}/persistent_volumes/reclaim_policy', 'PUT'] as const
}

export function usePutKubernetesIdPersistentVolumesReclaimPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdPersistentVolumesReclaimPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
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
              ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['persistent_volumes']['reclaim_policy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .persistent_volumes.reclaim_policy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdPodsKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['pods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/pods', params, keyArgs] as const
}

export function useGetKubernetesIdPods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['pods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdPodsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdPods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['pods']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdPodsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['pods']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).pods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdRbacEnabledKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/rbac_enabled', params] as const
}

export function useGetKubernetesIdRbacEnabled<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdRbacEnabledKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).rbac_enabled.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdRbacEnabled<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdRbacEnabledKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rbac_enabled']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).rbac_enabled.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdRoleBindingsDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/role_bindings/delete', 'POST'] as const
}

export function usePostKubernetesIdRoleBindingsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdRoleBindingsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']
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
              ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['role_bindings']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .role_bindings.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdRolebindingsKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/rolebindings', params] as const
}

export function useGetKubernetesIdRolebindings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['rolebindings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdRolebindingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdRolebindings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['rolebindings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdRolebindingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['rolebindings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).rolebindings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdRolesKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/roles', params] as const
}

export function useGetKubernetesIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdRolesDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/roles/delete', 'POST'] as const
}

export function usePostKubernetesIdRolesDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdRolesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.kubernetes>['roles']['delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .roles.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdSecretsKey(
  params: Parameters<typeof client.kubernetes>[0],
  options: Parameters<ReturnType<typeof client.kubernetes>['secrets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/secrets', params, keyArgs] as const
}

export function useGetKubernetesIdSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.kubernetes>['secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdSecretsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.kubernetes>['secrets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdSecretsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdSecretsCountKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/secrets/count', params] as const
}

export function useGetKubernetesIdSecretsCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdSecretsCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).secrets.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdSecretsCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdSecretsCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['secrets']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).secrets.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdServiceAccountsDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/service_accounts/delete', 'POST'] as const
}

export function usePostKubernetesIdServiceAccountsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdServiceAccountsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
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
              ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['service_accounts']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .service_accounts.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdServiceaccountsKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/serviceaccounts', params] as const
}

export function useGetKubernetesIdServiceaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdServiceaccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdServiceaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdServiceaccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['serviceaccounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).serviceaccounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdServicesKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/services', params, keyArgs] as const
}

export function useGetKubernetesIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdServicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdServicesCountKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/services/count', params] as const
}

export function useGetKubernetesIdServicesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['services']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdServicesCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).services.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdServicesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['services']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdServicesCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).services.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKubernetesIdServicesDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/services/delete', 'POST'] as const
}

export function usePostKubernetesIdServicesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['services']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['services']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['services']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdServicesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['services']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.kubernetes>['services']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.kubernetes>['services']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.kubernetes>['services']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['services']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .services.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdStorageClassesKey(
  params: Parameters<typeof client.kubernetes>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/storage_classes', params] as const
}

export function useGetKubernetesIdStorageClasses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdStorageClassesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).storage_classes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdStorageClasses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdStorageClassesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).storage_classes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdStorageClassesNameKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0],
) {
  return ['kubernetes', '/kubernetes/{id}/storage_classes/{name}', params, params2] as const
}

export function useGetKubernetesIdStorageClassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdStorageClassesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .storage_classes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdStorageClassesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdStorageClassesNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .storage_classes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKubernetesIdStorageClassesNameDefaultKey() {
  return ['kubernetes', '/kubernetes/{id}/storage_classes/{name}/default', 'PUT'] as const
}

export function usePutKubernetesIdStorageClassesNameDefault<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['storage_classes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKubernetesIdStorageClassesNameDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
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
              ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']>['default']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .storage_classes(params2)
          .default.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKubernetesIdStorageClassesDeleteKey() {
  return ['kubernetes', '/kubernetes/{id}/storage_classes/delete', 'POST'] as const
}

export function usePostKubernetesIdStorageClassesDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKubernetesIdStorageClassesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']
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
              ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.kubernetes>['storage_classes']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .kubernetes(params)
          .storage_classes.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKubernetesIdVersionKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/version', params] as const
}

export function useGetKubernetesIdVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['version']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdVersionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['version']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdVersionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdVolumesKey(
  params: Parameters<typeof client.kubernetes>[0],
  options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/{id}/volumes', params, keyArgs] as const
}

export function useGetKubernetesIdVolumes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdVolumesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdVolumes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdVolumesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).volumes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdVolumesNamespaceVolumeKey(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['volumes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>[0],
) {
  return [
    'kubernetes',
    '/kubernetes/{id}/volumes/{namespace}/{volume}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetKubernetesIdVolumesNamespaceVolume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['volumes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdVolumesNamespaceVolumeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .volumes(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdVolumesNamespaceVolume<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  params2: Parameters<ReturnType<typeof client.kubernetes>['volumes']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdVolumesNamespaceVolumeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.kubernetes>['volumes']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .kubernetes(params)
          .volumes(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesIdVolumesCountKey(params: Parameters<typeof client.kubernetes>[0]) {
  return ['kubernetes', '/kubernetes/{id}/volumes/count', params] as const
}

export function useGetKubernetesIdVolumesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdVolumesCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).volumes.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesIdVolumesCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.kubernetes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesIdVolumesCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.kubernetes>['volumes']['count']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes(params).volumes.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKubernetesConfigKey(
  options?: Parameters<typeof client.kubernetes.config.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kubernetes', '/kubernetes/config', keyArgs] as const
}

export function useGetKubernetesConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.kubernetes.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kubernetes.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kubernetes.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.kubernetes.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKubernetesConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.kubernetes.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.kubernetes.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.kubernetes.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKubernetesConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.kubernetes.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.kubernetes.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLdapCheckKey() {
  return ['ldap', '/ldap/check', 'POST'] as const
}

export function usePostLdapCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.ldap.check.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ldap.check.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ldap.check.post>[0]
      options?: Parameters<typeof client.ldap.check.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLdapCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ldap.check.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ldap.check.post>[0]
        options?: Parameters<typeof client.ldap.check.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ldap.check.post>[0]
            options?: Parameters<typeof client.ldap.check.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ldap.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMotdKey() {
  return ['motd', '/motd'] as const
}

export function useGetMotd<
  TError = Exclude<Awaited<ReturnType<typeof client.motd.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.motd.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMotdKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.motd.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMotd<
  TError = Exclude<Awaited<ReturnType<typeof client.motd.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.motd.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetMotdKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.motd.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.motd.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistriesKey() {
  return ['registries', '/registries'] as const
}

export function useGetRegistries<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistries<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.registries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRegistriesKey() {
  return ['registries', '/registries', 'POST'] as const
}

export function usePostRegistries<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.registries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.registries.post>[0]
      options?: Parameters<typeof client.registries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegistriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.registries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.registries.post>[0]
        options?: Parameters<typeof client.registries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.registries.post>[0]
            options?: Parameters<typeof client.registries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.registries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegistriesIdKey(params: Parameters<typeof client.registries>[0]) {
  return ['registries', '/registries/{id}', params] as const
}

export function useGetRegistriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.registries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistriesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.registries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistriesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRegistriesIdKey() {
  return ['registries', '/registries/{id}', 'PUT'] as const
}

export function usePutRegistriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.registries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registries>['put']>[0]
        options?: Parameters<ReturnType<typeof client.registries>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRegistriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registries>['put']>[0]
        options?: Parameters<ReturnType<typeof client.registries>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.registries>['put']>[0]
            options?: Parameters<ReturnType<typeof client.registries>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registries(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRegistriesIdKey() {
  return ['registries', '/registries/{id}', 'DELETE'] as const
}

export function useDeleteRegistriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.registries>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRegistriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.registries>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.registries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.registries>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registries(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegistriesIdConfigureKey() {
  return ['registries', '/registries/{id}/configure', 'POST'] as const
}

export function usePostRegistriesIdConfigure<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registries>['configure']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['configure']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registries>['configure']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registries>['configure']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegistriesIdConfigureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registries>['configure']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registries>['configure']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registries>['configure']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.registries>['configure']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registries>['configure']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .registries(params)
          .configure.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegistriesPingKey() {
  return ['registries', '/registries/ping', 'POST'] as const
}

export function usePostRegistriesPing<
  TError = Exclude<Awaited<ReturnType<typeof client.registries.ping.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.registries.ping.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.registries.ping.post>[0]
      options?: Parameters<typeof client.registries.ping.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegistriesPingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.registries.ping.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.registries.ping.post>[0]
        options?: Parameters<typeof client.registries.ping.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.registries.ping.post>[0]
            options?: Parameters<typeof client.registries.ping.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.registries.ping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResourceControlsKey() {
  return ['resource_controls', '/resource_controls', 'POST'] as const
}

export function usePostResourceControls<
  TError = Exclude<Awaited<ReturnType<typeof client.resource_controls.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.resource_controls.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.resource_controls.post>[0]
      options?: Parameters<typeof client.resource_controls.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResourceControlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.resource_controls.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.resource_controls.post>[0]
        options?: Parameters<typeof client.resource_controls.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.resource_controls.post>[0]
            options?: Parameters<typeof client.resource_controls.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.resource_controls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutResourceControlsIdKey() {
  return ['resource_controls', '/resource_controls/{id}', 'PUT'] as const
}

export function usePutResourceControlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_controls>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resource_controls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resource_controls>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resource_controls>['put']>[0]
        options?: Parameters<ReturnType<typeof client.resource_controls>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutResourceControlsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resource_controls>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.resource_controls>['put']>[0]
        options?: Parameters<ReturnType<typeof client.resource_controls>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.resource_controls>['put']>[0]
            options?: Parameters<ReturnType<typeof client.resource_controls>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.resource_controls(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteResourceControlsIdKey() {
  return ['resource_controls', '/resource_controls/{id}', 'DELETE'] as const
}

export function useDeleteResourceControlsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.resource_controls>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.resource_controls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resource_controls>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteResourceControlsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.resource_controls>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.resource_controls>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.resource_controls(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRestoreKey() {
  return ['restore', '/restore', 'POST'] as const
}

export function usePostRestore<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.restore.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.restore.post>[0]
      options?: Parameters<typeof client.restore.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.restore.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.restore.post>[0]
        options?: Parameters<typeof client.restore.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.restore.post>[0]
            options?: Parameters<typeof client.restore.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRolesKey() {
  return ['roles', '/roles'] as const
}

export function useGetRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetRolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetRolesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsKey() {
  return ['settings', '/settings'] as const
}

export function useGetSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSettingsKey() {
  return ['settings', '/settings', 'PUT'] as const
}

export function usePutSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.settings.put>[0]
      options?: Parameters<typeof client.settings.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.settings.put>[0]
        options?: Parameters<typeof client.settings.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.settings.put>[0]
            options?: Parameters<typeof client.settings.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSettingsPublicKey() {
  return ['settings', '/settings/public'] as const
}

export function useGetSettingsPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsPublicKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.settings.public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSettingsPublicKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.settings.public.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings.public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSslKey() {
  return ['ssl', '/ssl'] as const
}

export function useGetSsl<
  TError = Exclude<Awaited<ReturnType<typeof client.ssl.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ssl.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetSslKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.ssl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSsl<
  TError = Exclude<Awaited<ReturnType<typeof client.ssl.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ssl.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetSslKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ssl.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ssl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSslKey() {
  return ['ssl', '/ssl', 'PUT'] as const
}

export function usePutSsl<
  TError = Exclude<Awaited<ReturnType<typeof client.ssl.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ssl.put>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.ssl.put>[0]; options?: Parameters<typeof client.ssl.put>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSslKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ssl.put>>, { error: null }>['data'],
      TError,
      Key,
      { body: Parameters<typeof client.ssl.put>[0]; options?: Parameters<typeof client.ssl.put>[1] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ssl.put>[0]
            options?: Parameters<typeof client.ssl.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.ssl.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStacksKey(options?: Parameters<typeof client.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stacks', '/stacks', keyArgs] as const
}

export function useGetStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.stacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.stacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStacksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetStacksIdKey(params: Parameters<typeof client.stacks>[0]) {
  return ['stacks', '/stacks/{id}', params] as const
}

export function useGetStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStacksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStacksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutStacksIdKey() {
  return ['stacks', '/stacks/{id}', 'PUT'] as const
}

export function usePutStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutStacksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.stacks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStacksIdKey() {
  return ['stacks', '/stacks/{id}', 'DELETE'] as const
}

export function useDeleteStacksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStacksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutStacksIdAssociateKey() {
  return ['stacks', '/stacks/{id}/associate', 'PUT'] as const
}

export function usePutStacksIdAssociate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['associate']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['associate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutStacksIdAssociateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['associate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[0]
            options: Parameters<ReturnType<typeof client.stacks>['associate']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).associate.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStacksIdFileKey(params: Parameters<typeof client.stacks>[0]) {
  return ['stacks', '/stacks/{id}/file', params] as const
}

export function useGetStacksIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stacks>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStacksIdFileKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks(params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStacksIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.stacks>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStacksIdFileKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stacks(params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStacksIdGitKey() {
  return ['stacks', '/stacks/{id}/git', 'POST'] as const
}

export function usePostStacksIdGit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['git']['post']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['git']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksIdGitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['git']['post']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['git']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.stacks>['git']['post']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['git']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).git.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutStacksIdGitRedeployKey() {
  return ['stacks', '/stacks/{id}/git/redeploy', 'PUT'] as const
}

export function usePutStacksIdGitRedeploy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['redeploy']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['redeploy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutStacksIdGitRedeployKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['git']['redeploy']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['git']['redeploy']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).git.redeploy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStacksIdMigrateKey() {
  return ['stacks', '/stacks/{id}/migrate', 'POST'] as const
}

export function usePostStacksIdMigrate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['migrate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['migrate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksIdMigrateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['migrate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.stacks>['migrate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).migrate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStacksIdStartKey() {
  return ['stacks', '/stacks/{id}/start', 'POST'] as const
}

export function usePostStacksIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['start']['post']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['start']['post']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.stacks>['start']['post']>[0]
            options: Parameters<ReturnType<typeof client.stacks>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStacksIdStopKey() {
  return ['stacks', '/stacks/{id}/stop', 'POST'] as const
}

export function usePostStacksIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[0]
        options: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[0]
            options: Parameters<ReturnType<typeof client.stacks>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks(params).stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStacksCreateKubernetesRepositoryKey() {
  return ['stacks', '/stacks/create/kubernetes/repository', 'POST'] as const
}

export function usePostStacksCreateKubernetesRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.repository.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.kubernetes.repository.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.create.kubernetes.repository.post>[0]
      options: Parameters<typeof client.stacks.create.kubernetes.repository.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksCreateKubernetesRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stacks.create.kubernetes.repository.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.create.kubernetes.repository.post>[0]
        options: Parameters<typeof client.stacks.create.kubernetes.repository.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.create.kubernetes.repository.post>[0]
            options: Parameters<typeof client.stacks.create.kubernetes.repository.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.create.kubernetes.repository.post(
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

export function getPostStacksCreateKubernetesStringKey() {
  return ['stacks', '/stacks/create/kubernetes/string', 'POST'] as const
}

export function usePostStacksCreateKubernetesString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.string.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.kubernetes.string.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.create.kubernetes.string.post>[0]
      options: Parameters<typeof client.stacks.create.kubernetes.string.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksCreateKubernetesStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stacks.create.kubernetes.string.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.create.kubernetes.string.post>[0]
        options: Parameters<typeof client.stacks.create.kubernetes.string.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.create.kubernetes.string.post>[0]
            options: Parameters<typeof client.stacks.create.kubernetes.string.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.create.kubernetes.string.post(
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

export function getPostStacksCreateKubernetesUrlKey() {
  return ['stacks', '/stacks/create/kubernetes/url', 'POST'] as const
}

export function usePostStacksCreateKubernetesUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.kubernetes.url.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.kubernetes.url.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.create.kubernetes.url.post>[0]
      options: Parameters<typeof client.stacks.create.kubernetes.url.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksCreateKubernetesUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stacks.create.kubernetes.url.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.create.kubernetes.url.post>[0]
        options: Parameters<typeof client.stacks.create.kubernetes.url.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.create.kubernetes.url.post>[0]
            options: Parameters<typeof client.stacks.create.kubernetes.url.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.create.kubernetes.url.post(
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

export function getPostStacksCreateStandaloneFileKey() {
  return ['stacks', '/stacks/create/standalone/file', 'POST'] as const
}

export function usePostStacksCreateStandaloneFile<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.file.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.standalone.file.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.create.standalone.file.post>[0]
      options: Parameters<typeof client.stacks.create.standalone.file.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksCreateStandaloneFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stacks.create.standalone.file.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.create.standalone.file.post>[0]
        options: Parameters<typeof client.stacks.create.standalone.file.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.create.standalone.file.post>[0]
            options: Parameters<typeof client.stacks.create.standalone.file.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.create.standalone.file.post(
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

export function getPostStacksCreateStandaloneRepositoryKey() {
  return ['stacks', '/stacks/create/standalone/repository', 'POST'] as const
}

export function usePostStacksCreateStandaloneRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.repository.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.standalone.repository.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.create.standalone.repository.post>[0]
      options: Parameters<typeof client.stacks.create.standalone.repository.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksCreateStandaloneRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stacks.create.standalone.repository.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.create.standalone.repository.post>[0]
        options: Parameters<typeof client.stacks.create.standalone.repository.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.create.standalone.repository.post>[0]
            options: Parameters<typeof client.stacks.create.standalone.repository.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.create.standalone.repository.post(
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

export function getPostStacksCreateStandaloneStringKey() {
  return ['stacks', '/stacks/create/standalone/string', 'POST'] as const
}

export function usePostStacksCreateStandaloneString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.standalone.string.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.standalone.string.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.create.standalone.string.post>[0]
      options: Parameters<typeof client.stacks.create.standalone.string.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksCreateStandaloneStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stacks.create.standalone.string.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.create.standalone.string.post>[0]
        options: Parameters<typeof client.stacks.create.standalone.string.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.create.standalone.string.post>[0]
            options: Parameters<typeof client.stacks.create.standalone.string.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.create.standalone.string.post(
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

export function getPostStacksCreateSwarmFileKey() {
  return ['stacks', '/stacks/create/swarm/file', 'POST'] as const
}

export function usePostStacksCreateSwarmFile<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.create.swarm.file.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.swarm.file.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.create.swarm.file.post>[0]
      options: Parameters<typeof client.stacks.create.swarm.file.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksCreateSwarmFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stacks.create.swarm.file.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.create.swarm.file.post>[0]
        options: Parameters<typeof client.stacks.create.swarm.file.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.create.swarm.file.post>[0]
            options: Parameters<typeof client.stacks.create.swarm.file.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.create.swarm.file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStacksCreateSwarmRepositoryKey() {
  return ['stacks', '/stacks/create/swarm/repository', 'POST'] as const
}

export function usePostStacksCreateSwarmRepository<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.swarm.repository.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.swarm.repository.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.create.swarm.repository.post>[0]
      options: Parameters<typeof client.stacks.create.swarm.repository.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksCreateSwarmRepositoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stacks.create.swarm.repository.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.create.swarm.repository.post>[0]
        options: Parameters<typeof client.stacks.create.swarm.repository.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.create.swarm.repository.post>[0]
            options: Parameters<typeof client.stacks.create.swarm.repository.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.create.swarm.repository.post(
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

export function getPostStacksCreateSwarmStringKey() {
  return ['stacks', '/stacks/create/swarm/string', 'POST'] as const
}

export function usePostStacksCreateSwarmString<
  TError = Exclude<
    Awaited<ReturnType<typeof client.stacks.create.swarm.string.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.stacks.create.swarm.string.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.stacks.create.swarm.string.post>[0]
      options: Parameters<typeof client.stacks.create.swarm.string.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksCreateSwarmStringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.stacks.create.swarm.string.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.stacks.create.swarm.string.post>[0]
        options: Parameters<typeof client.stacks.create.swarm.string.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.stacks.create.swarm.string.post>[0]
            options: Parameters<typeof client.stacks.create.swarm.string.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.create.swarm.string.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStacksNameNameKey() {
  return ['stacks', '/stacks/name/{name}', 'DELETE'] as const
}

export function useDeleteStacksNameName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks.name>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks.name>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks.name>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks.name>['delete']>[0]
        options: Parameters<ReturnType<typeof client.stacks.name>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStacksNameNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks.name>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks.name>['delete']>[0]
        options: Parameters<ReturnType<typeof client.stacks.name>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.stacks.name>['delete']>[0]
            options: Parameters<ReturnType<typeof client.stacks.name>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.name(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStacksWebhooksWebhookIDKey() {
  return ['stacks', '/stacks/webhooks/{webhookID}', 'POST'] as const
}

export function usePostStacksWebhooksWebhookID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks.webhooks>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stacks.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks.webhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStacksWebhooksWebhookIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.stacks.webhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.stacks.webhooks>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.stacks.webhooks(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStatusKey() {
  return ['status', '/status'] as const
}

export function useGetStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemInfoKey() {
  return ['system', '/system/info'] as const
}

export function useGetSystemInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemNodesKey() {
  return ['system', '/system/nodes'] as const
}

export function useGetSystemNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.system.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemNodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.system.nodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.nodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemNodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.system.nodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.nodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemStatusKey() {
  return ['system', '/system/status'] as const
}

export function useGetSystemStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.system.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.system.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSystemUpgradeKey() {
  return ['system', '/system/upgrade', 'POST'] as const
}

export function usePostSystemUpgrade<
  TError = Exclude<Awaited<ReturnType<typeof client.system.upgrade.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.upgrade.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.system.upgrade.post>[0]
      options?: Parameters<typeof client.system.upgrade.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSystemUpgradeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.system.upgrade.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.system.upgrade.post>[0]
        options?: Parameters<typeof client.system.upgrade.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.system.upgrade.post>[0]
            options?: Parameters<typeof client.system.upgrade.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.system.upgrade.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSystemVersionKey() {
  return ['system', '/system/version'] as const
}

export function useGetSystemVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.system.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.system.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSystemVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.system.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsKey() {
  return ['tags', '/tags'] as const
}

export function useGetTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsKey() {
  return ['tags', '/tags', 'POST'] as const
}

export function usePostTags<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tags.post>[0]
      options?: Parameters<typeof client.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tags.post>[0]
        options?: Parameters<typeof client.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tags.post>[0]
            options?: Parameters<typeof client.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTagsIdKey() {
  return ['tags', '/tags/{id}', 'DELETE'] as const
}

export function useDeleteTagsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamMembershipsKey() {
  return ['team_memberships', '/team_memberships'] as const
}

export function useGetTeamMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamMembershipsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.team_memberships.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamMembershipsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.team_memberships.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.team_memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeamMembershipsKey() {
  return ['team_memberships', '/team_memberships', 'POST'] as const
}

export function usePostTeamMemberships<
  TError = Exclude<Awaited<ReturnType<typeof client.team_memberships.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.team_memberships.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.team_memberships.post>[0]
      options?: Parameters<typeof client.team_memberships.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamMembershipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.team_memberships.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.team_memberships.post>[0]
        options?: Parameters<typeof client.team_memberships.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.team_memberships.post>[0]
            options?: Parameters<typeof client.team_memberships.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.team_memberships.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTeamMembershipsIdKey() {
  return ['team_memberships', '/team_memberships/{id}', 'PUT'] as const
}

export function usePutTeamMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team_memberships>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team_memberships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.team_memberships>['put']>[0]
        options?: Parameters<ReturnType<typeof client.team_memberships>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTeamMembershipsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team_memberships>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.team_memberships>['put']>[0]
        options?: Parameters<ReturnType<typeof client.team_memberships>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.team_memberships>['put']>[0]
            options?: Parameters<ReturnType<typeof client.team_memberships>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.team_memberships(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTeamMembershipsIdKey() {
  return ['team_memberships', '/team_memberships/{id}', 'DELETE'] as const
}

export function useDeleteTeamMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.team_memberships>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.team_memberships>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team_memberships>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTeamMembershipsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.team_memberships>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.team_memberships>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.team_memberships(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamsKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function useGetTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.teams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.teams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTeamsKey() {
  return ['teams', '/teams', 'POST'] as const
}

export function usePostTeams<
  TError = Exclude<Awaited<ReturnType<typeof client.teams.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.teams.post>[0]
      options?: Parameters<typeof client.teams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTeamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.teams.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.teams.post>[0]
        options?: Parameters<typeof client.teams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.teams.post>[0]
            options?: Parameters<typeof client.teams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamsIdKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{id}', params] as const
}

export function useGetTeamsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTeamsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTeamsIdKey() {
  return ['teams', '/teams/{id}', 'PUT'] as const
}

export function usePutTeamsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTeamsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.teams>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.teams>['put']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.teams>['put']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTeamsIdKey() {
  return ['teams', '/teams/{id}', 'DELETE'] as const
}

export function useDeleteTeamsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTeamsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.teams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.teams>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.teams(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamsIdMembershipsKey(params: Parameters<typeof client.teams>[0]) {
  return ['teams', '/teams/{id}/memberships', params] as const
}

export function useGetTeamsIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsIdMembershipsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamsIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.teams>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamsIdMembershipsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.teams>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.teams(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplatesKey() {
  return ['templates', '/templates'] as const
}

export function useGetTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTemplatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTemplatesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTemplatesIdFileKey() {
  return ['templates', '/templates/{id}/file', 'POST'] as const
}

export function usePostTemplatesIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['file']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['file']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.templates>['file']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['file']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesIdFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates>['file']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.templates>['file']['post']>[0]
        options?: Parameters<ReturnType<typeof client.templates>['file']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.templates>['file']['post']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['file']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates(params).file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTemplatesHelmKey(options: Parameters<typeof client.templates.helm.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/helm', keyArgs] as const
}

export function useGetTemplatesHelm<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.helm.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.templates.helm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesHelmKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.helm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesHelm<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.helm.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.templates.helm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesHelmKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.templates.helm.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.helm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTemplatesHelmCommandKey(
  params: Parameters<typeof client.templates.helm>[0],
  options: Parameters<ReturnType<typeof client.templates.helm>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/helm/{command}', params, keyArgs] as const
}

export function useGetTemplatesHelmCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates.helm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.templates.helm>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesHelmCommandKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.helm(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTemplatesHelmCommand<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates.helm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.templates.helm>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTemplatesHelmCommandKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.templates.helm>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.templates.helm(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUploadTlsCertificateKey() {
  return ['upload', '/upload/tls/{certificate}', 'POST'] as const
}

export function usePostUploadTlsCertificate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.upload.tls>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.upload.tls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.upload.tls>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.upload.tls>['post']>[0]
        options?: Parameters<ReturnType<typeof client.upload.tls>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadTlsCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.upload.tls>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.upload.tls>['post']>[0]
        options?: Parameters<ReturnType<typeof client.upload.tls>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.upload.tls>['post']>[0]
            options?: Parameters<ReturnType<typeof client.upload.tls>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.upload.tls(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersKey() {
  return ['users', '/users', 'POST'] as const
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options?: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function useGetUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersIdKey() {
  return ['users', '/users/{id}', 'PUT'] as const
}

export function usePutUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersIdKey() {
  return ['users', '/users/{id}', 'DELETE'] as const
}

export function useDeleteUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdEffectiveAccessKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/effective-access', params] as const
}

export function useGetUsersIdEffectiveAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['effective-access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdEffectiveAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params)['effective-access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdEffectiveAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['effective-access']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdEffectiveAccessKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['effective-access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params)['effective-access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdHelmRepositoriesKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/helm/repositories', params] as const
}

export function useGetUsersIdHelmRepositories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdHelmRepositoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).helm.repositories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdHelmRepositories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdHelmRepositoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).helm.repositories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersIdHelmRepositoriesKey() {
  return ['users', '/users/{id}/helm/repositories', 'POST'] as const
}

export function usePostUsersIdHelmRepositories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIdHelmRepositoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['helm']['repositories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['helm']['repositories']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .helm.repositories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersIdHelmRepositoriesRepositoryIDKey() {
  return ['users', '/users/{id}/helm/repositories/{repositoryID}', 'DELETE'] as const
}

export function useDeleteUsersIdHelmRepositoriesRepositoryID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['helm']['repositories']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersIdHelmRepositoriesRepositoryIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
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
              ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['helm']['repositories']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .helm.repositories(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdMembershipsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/memberships', params] as const
}

export function useGetUsersIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdMembershipsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdMemberships<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['memberships']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdMembershipsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['memberships']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).memberships.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersIdPasswdKey() {
  return ['users', '/users/{id}/passwd', 'PUT'] as const
}

export function usePutUsersIdPasswd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['passwd']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['passwd']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['passwd']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['passwd']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersIdPasswdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['passwd']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['passwd']['put']>[0]
        options?: Parameters<ReturnType<typeof client.users>['passwd']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['passwd']['put']>[0]
            options?: Parameters<ReturnType<typeof client.users>['passwd']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).passwd.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdTokensKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/tokens', params] as const
}

export function useGetUsersIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersIdTokensKey() {
  return ['users', '/users/{id}/tokens', 'POST'] as const
}

export function usePostUsersIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIdTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['tokens']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['tokens']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersIdTokensKeyIDKey() {
  return ['users', '/users/{id}/tokens/{keyID}', 'DELETE'] as const
}

export function useDeleteUsersIdTokensKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersIdTokensKeyIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['tokens']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .tokens(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersAdminCheckKey() {
  return ['users', '/users/admin/check'] as const
}

export function useGetUsersAdminCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.users.admin.check.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.admin.check.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.admin.check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersAdminCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.admin.check.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.admin.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersAdminCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.users.admin.check.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.admin.check.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.admin.check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersAdminCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.admin.check.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.admin.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersAdminInitKey() {
  return ['users', '/users/admin/init', 'POST'] as const
}

export function usePostUsersAdminInit<
  TError = Exclude<Awaited<ReturnType<typeof client.users.admin.init.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.admin.init.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.admin.init.post>[0]
      options?: Parameters<typeof client.users.admin.init.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersAdminInitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.admin.init.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.admin.init.post>[0]
        options?: Parameters<typeof client.users.admin.init.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.admin.init.post>[0]
            options?: Parameters<typeof client.users.admin.init.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.admin.init.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersMeKey() {
  return ['users', '/users/me'] as const
}

export function useGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebhooksKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function useGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWebhooksKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.post>[0]
        options?: Parameters<typeof client.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutWebhooksIdKey() {
  return ['webhooks', '/webhooks/{id}', 'PUT'] as const
}

export function usePutWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksIdKey() {
  return ['webhooks', '/webhooks/{id}', 'POST'] as const
}

export function usePostWebhooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['post']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWebhooksIdKey() {
  return ['webhooks', '/webhooks/{id}', 'DELETE'] as const
}

export function useDeleteWebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebsocketAttachKey(
  options: Parameters<typeof client.websocket.attach.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/attach', keyArgs] as const
}

export function useGetWebsocketAttach<
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.attach.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.websocket.attach.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebsocketAttachKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.websocket.attach.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebsocketAttach<
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.attach.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.websocket.attach.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebsocketAttachKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.websocket.attach.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.websocket.attach.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebsocketExecKey(options: Parameters<typeof client.websocket.exec.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/exec', keyArgs] as const
}

export function useGetWebsocketExec<
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.exec.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.websocket.exec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebsocketExecKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.websocket.exec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebsocketExec<
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.exec.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.websocket.exec.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebsocketExecKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.websocket.exec.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.websocket.exec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebsocketKubernetesShellKey(
  options: Parameters<(typeof client.websocket)['kubernetes-shell']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/kubernetes-shell', keyArgs] as const
}

export function useGetWebsocketKubernetesShell<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.websocket)['kubernetes-shell']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebsocketKubernetesShellKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.websocket['kubernetes-shell'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebsocketKubernetesShell<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.websocket)['kubernetes-shell']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebsocketKubernetesShellKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.websocket)['kubernetes-shell']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.websocket['kubernetes-shell'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWebsocketPodKey(options: Parameters<typeof client.websocket.pod.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['websocket', '/websocket/pod', keyArgs] as const
}

export function useGetWebsocketPod<
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.pod.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.websocket.pod.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebsocketPodKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.websocket.pod.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebsocketPod<
  TError = Exclude<Awaited<ReturnType<typeof client.websocket.pod.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.websocket.pod.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWebsocketPodKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.websocket.pod.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.websocket.pod.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
