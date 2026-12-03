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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1PermissionsListAllQueryKey(
  options: Parameters<(typeof client.api.v1)['permissions.listAll']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/permissions.listAll', keyArgs] as const
}

export function getApiV1PermissionsListAllQueryOptions(
  options: Parameters<(typeof client.api.v1)['permissions.listAll']['get']>[0],
) {
  return {
    queryKey: getApiV1PermissionsListAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['permissions.listAll'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PermissionsListAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['permissions.listAll']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['permissions.listAll']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['permissions.listAll']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['permissions.listAll']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PermissionsListAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['permissions.listAll']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PermissionsListAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['permissions.listAll'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1PermissionsUpdateMutationKey() {
  return ['api', '/api/v1/permissions.update', 'POST'] as const
}

export function getPostApiV1PermissionsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['permissions.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['permissions.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['permissions.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['permissions.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PermissionsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['permissions.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PermissionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['permissions.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['permissions.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['permissions.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['permissions.update']['post']>[1]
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
  const mutationDefaults = getPostApiV1PermissionsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PermissionsAddRoleMutationKey() {
  return ['api', '/api/v1/permissions.addRole', 'POST'] as const
}

export function getPostApiV1PermissionsAddRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['permissions.addRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['permissions.addRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['permissions.addRole']['post']>[0]
      options: Parameters<(typeof client.api.v1)['permissions.addRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PermissionsAddRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['permissions.addRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PermissionsAddRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['permissions.addRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['permissions.addRole']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['permissions.addRole']['post']>[0]
            options: Parameters<(typeof client.api.v1)['permissions.addRole']['post']>[1]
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
  const mutationDefaults = getPostApiV1PermissionsAddRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PermissionsRemoveRoleMutationKey() {
  return ['api', '/api/v1/permissions.removeRole', 'POST'] as const
}

export function getPostApiV1PermissionsRemoveRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['permissions.removeRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['permissions.removeRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['permissions.removeRole']['post']>[0]
      options: Parameters<(typeof client.api.v1)['permissions.removeRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PermissionsRemoveRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['permissions.removeRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PermissionsRemoveRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['permissions.removeRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['permissions.removeRole']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['permissions.removeRole']['post']>[0]
            options: Parameters<(typeof client.api.v1)['permissions.removeRole']['post']>[1]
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
  const mutationDefaults = getPostApiV1PermissionsRemoveRoleMutationOptions<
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

export function getPostApiV1RolesCreateMutationKey() {
  return ['api', '/api/v1/roles.create', 'POST'] as const
}

export function getPostApiV1RolesCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['roles.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['roles.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['roles.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RolesCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['roles.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RolesCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['roles.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['roles.create']['post']>[1]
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
  const mutationDefaults = getPostApiV1RolesCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RolesUpdateMutationKey() {
  return ['api', '/api/v1/roles.update', 'POST'] as const
}

export function getPostApiV1RolesUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['roles.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['roles.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['roles.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RolesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['roles.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RolesUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['roles.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['roles.update']['post']>[1]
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
  const mutationDefaults = getPostApiV1RolesUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RolesAddUserToRoleMutationKey() {
  return ['api', '/api/v1/roles.addUserToRole', 'POST'] as const
}

export function getPostApiV1RolesAddUserToRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.addUserToRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['roles.addUserToRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['roles.addUserToRole']['post']>[0]
      options: Parameters<(typeof client.api.v1)['roles.addUserToRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RolesAddUserToRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['roles.addUserToRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RolesAddUserToRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.addUserToRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.addUserToRole']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['roles.addUserToRole']['post']>[0]
            options: Parameters<(typeof client.api.v1)['roles.addUserToRole']['post']>[1]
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
  const mutationDefaults = getPostApiV1RolesAddUserToRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RolesGetUsersInRoleQueryKey(
  options: Parameters<(typeof client.api.v1)['roles.getUsersInRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/roles.getUsersInRole', keyArgs] as const
}

export function getApiV1RolesGetUsersInRoleQueryOptions(
  options: Parameters<(typeof client.api.v1)['roles.getUsersInRole']['get']>[0],
) {
  return {
    queryKey: getApiV1RolesGetUsersInRoleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['roles.getUsersInRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RolesGetUsersInRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['roles.getUsersInRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.getUsersInRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.getUsersInRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.getUsersInRole']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RolesGetUsersInRoleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['roles.getUsersInRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RolesGetUsersInRoleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['roles.getUsersInRole'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1RolesListQueryKey() {
  return ['api', '/api/v1/roles.list'] as const
}

export function getApiV1RolesListQueryOptions(
  options: Parameters<(typeof client.api.v1)['roles.list']['get']>[0],
) {
  return {
    queryKey: getApiV1RolesListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['roles.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RolesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['roles.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['roles.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RolesListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['roles.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RolesListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['roles.list'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1RolesSyncQueryKey(
  options: Parameters<(typeof client.api.v1)['roles.sync']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/roles.sync', keyArgs] as const
}

export function getApiV1RolesSyncQueryOptions(
  options: Parameters<(typeof client.api.v1)['roles.sync']['get']>[0],
) {
  return {
    queryKey: getApiV1RolesSyncQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['roles.sync'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RolesSync<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['roles.sync']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['roles.sync']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.sync']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.sync']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RolesSyncQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['roles.sync']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RolesSyncQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['roles.sync'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1RolesDeleteMutationKey() {
  return ['api', '/api/v1/roles.delete', 'POST'] as const
}

export function getPostApiV1RolesDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['roles.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['roles.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['roles.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RolesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['roles.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RolesDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['roles.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['roles.delete']['post']>[1]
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
  const mutationDefaults = getPostApiV1RolesDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1RolesRemoveUserFromRoleMutationKey() {
  return ['api', '/api/v1/roles.removeUserFromRole', 'POST'] as const
}

export function getPostApiV1RolesRemoveUserFromRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.removeUserFromRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['roles.removeUserFromRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['roles.removeUserFromRole']['post']>[0]
      options: Parameters<(typeof client.api.v1)['roles.removeUserFromRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RolesRemoveUserFromRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['roles.removeUserFromRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RolesRemoveUserFromRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.removeUserFromRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.removeUserFromRole']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['roles.removeUserFromRole']['post']>[0]
            options: Parameters<(typeof client.api.v1)['roles.removeUserFromRole']['post']>[1]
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
  const mutationDefaults = getPostApiV1RolesRemoveUserFromRoleMutationOptions<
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

export function getApiV1RolesGetUsersInPublicRolesQueryKey() {
  return ['api', '/api/v1/roles.getUsersInPublicRoles'] as const
}

export function getApiV1RolesGetUsersInPublicRolesQueryOptions(
  options: Parameters<(typeof client.api.v1)['roles.getUsersInPublicRoles']['get']>[0],
) {
  return {
    queryKey: getApiV1RolesGetUsersInPublicRolesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['roles.getUsersInPublicRoles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RolesGetUsersInPublicRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['roles.getUsersInPublicRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['roles.getUsersInPublicRoles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.getUsersInPublicRoles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['roles.getUsersInPublicRoles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RolesGetUsersInPublicRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['roles.getUsersInPublicRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RolesGetUsersInPublicRolesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['roles.getUsersInPublicRoles'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersCreateMutationKey() {
  return ['api', '/api/v1/users.create', 'POST'] as const
}

export function getPostApiV1UsersCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.create']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersRegisterMutationKey() {
  return ['api', '/api/v1/users.register', 'POST'] as const
}

export function getPostApiV1UsersRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.register']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.register']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['users.register']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.register'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRegister<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.register']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.register']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['users.register']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersUpdateMutationKey() {
  return ['api', '/api/v1/users.update', 'POST'] as const
}

export function getPostApiV1UsersUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.update']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersUpdateOwnBasicInfoMutationKey() {
  return ['api', '/api/v1/users.updateOwnBasicInfo', 'POST'] as const
}

export function getPostApiV1UsersUpdateOwnBasicInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.updateOwnBasicInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.updateOwnBasicInfo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.updateOwnBasicInfo']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.updateOwnBasicInfo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUpdateOwnBasicInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.updateOwnBasicInfo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersUpdateOwnBasicInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.updateOwnBasicInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.updateOwnBasicInfo']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.updateOwnBasicInfo']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.updateOwnBasicInfo']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersUpdateOwnBasicInfoMutationOptions<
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

export function getApiV1UsersInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['users.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.info', keyArgs] as const
}

export function getApiV1UsersInfoQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.info']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['users.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.info'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1UsersListQueryKey(
  options: Parameters<(typeof client.api.v1)['users.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.list', keyArgs] as const
}

export function getApiV1UsersListQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.list']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['users.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.list'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersSetAvatarMutationKey() {
  return ['api', '/api/v1/users.setAvatar', 'POST'] as const
}

export function getPostApiV1UsersSetAvatarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.setAvatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.setAvatar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.setAvatar']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.setAvatar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersSetAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.setAvatar'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersSetAvatar<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.setAvatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.setAvatar']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.setAvatar']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.setAvatar']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersSetAvatarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersGetAvatarQueryKey(
  options: Parameters<(typeof client.api.v1)['users.getAvatar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.getAvatar', keyArgs] as const
}

export function getApiV1UsersGetAvatarQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.getAvatar']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersGetAvatarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.getAvatar'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersGetAvatar<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.getAvatar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.getAvatar']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getAvatar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getAvatar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersGetAvatarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.getAvatar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersGetAvatarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.getAvatar'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersResetAvatarMutationKey() {
  return ['api', '/api/v1/users.resetAvatar', 'POST'] as const
}

export function getPostApiV1UsersResetAvatarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.resetAvatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.resetAvatar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.resetAvatar']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.resetAvatar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersResetAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.resetAvatar'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersResetAvatar<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.resetAvatar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.resetAvatar']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.resetAvatar']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.resetAvatar']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersResetAvatarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersSetStatusMutationKey() {
  return ['api', '/api/v1/users.setStatus', 'POST'] as const
}

export function getPostApiV1UsersSetStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.setStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.setStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.setStatus']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.setStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersSetStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.setStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersSetStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.setStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.setStatus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.setStatus']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.setStatus']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersSetStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersGetStatusQueryKey(
  options?: Parameters<(typeof client.api.v1)['users.getStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.getStatus', keyArgs] as const
}

export function getApiV1UsersGetStatusQueryOptions(
  options?: Parameters<(typeof client.api.v1)['users.getStatus']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersGetStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.getStatus'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersGetStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.getStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.getStatus']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getStatus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getStatus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersGetStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['users.getStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersGetStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.getStatus'].get({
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

export function getPostApiV1UsersSetActiveStatusMutationKey() {
  return ['api', '/api/v1/users.setActiveStatus', 'POST'] as const
}

export function getPostApiV1UsersSetActiveStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.setActiveStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.setActiveStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.setActiveStatus']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.setActiveStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersSetActiveStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.setActiveStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersSetActiveStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.setActiveStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.setActiveStatus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.setActiveStatus']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.setActiveStatus']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersSetActiveStatusMutationOptions<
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

export function getPostApiV1UsersDeactivateIdleMutationKey() {
  return ['api', '/api/v1/users.deactivateIdle', 'POST'] as const
}

export function getPostApiV1UsersDeactivateIdleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.deactivateIdle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.deactivateIdle']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.deactivateIdle']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.deactivateIdle']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersDeactivateIdleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.deactivateIdle'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersDeactivateIdle<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.deactivateIdle']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.deactivateIdle']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.deactivateIdle']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.deactivateIdle']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersDeactivateIdleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersGetPresenceQueryKey(
  options: Parameters<(typeof client.api.v1)['users.getPresence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.getPresence', keyArgs] as const
}

export function getApiV1UsersGetPresenceQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.getPresence']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersGetPresenceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.getPresence'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersGetPresence<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.getPresence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.getPresence']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getPresence']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getPresence']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersGetPresenceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.getPresence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersGetPresenceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.getPresence'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1UsersPresenceQueryKey(
  options: Parameters<(typeof client.api.v1)['users.presence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.presence', keyArgs] as const
}

export function getApiV1UsersPresenceQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.presence']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersPresenceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.presence'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersPresence<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.presence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.presence']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.presence']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.presence']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersPresenceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.presence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersPresenceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.presence'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersDeleteMutationKey() {
  return ['api', '/api/v1/users.delete', 'POST'] as const
}

export function getPostApiV1UsersDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.delete']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersDeleteOwnAccountMutationKey() {
  return ['api', '/api/v1/users.deleteOwnAccount', 'POST'] as const
}

export function getPostApiV1UsersDeleteOwnAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.deleteOwnAccount']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.deleteOwnAccount']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.deleteOwnAccount']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.deleteOwnAccount']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersDeleteOwnAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.deleteOwnAccount'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersDeleteOwnAccount<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.deleteOwnAccount']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.deleteOwnAccount']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.deleteOwnAccount']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.deleteOwnAccount']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersDeleteOwnAccountMutationOptions<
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

export function getPostApiV1UsersCreateTokenMutationKey() {
  return ['api', '/api/v1/users.createToken', 'POST'] as const
}

export function getPostApiV1UsersCreateTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.createToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.createToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.createToken']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.createToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersCreateTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.createToken'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersCreateToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.createToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.createToken']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.createToken']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.createToken']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersCreateTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersGetPreferencesQueryKey() {
  return ['api', '/api/v1/users.getPreferences'] as const
}

export function getApiV1UsersGetPreferencesQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.getPreferences']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersGetPreferencesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.getPreferences'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersGetPreferences<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.getPreferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.getPreferences']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getPreferences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getPreferences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersGetPreferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.getPreferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersGetPreferencesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.getPreferences'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersSetPreferencesMutationKey() {
  return ['api', '/api/v1/users.setPreferences', 'POST'] as const
}

export function getPostApiV1UsersSetPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.setPreferences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.setPreferences']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.setPreferences']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.setPreferences']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersSetPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.setPreferences'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersSetPreferences<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.setPreferences']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.setPreferences']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.setPreferences']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.setPreferences']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersSetPreferencesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersForgotPasswordMutationKey() {
  return ['api', '/api/v1/users.forgotPassword', 'POST'] as const
}

export function getPostApiV1UsersForgotPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.forgotPassword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.forgotPassword']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.forgotPassword']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['users.forgotPassword']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersForgotPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.forgotPassword'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersForgotPassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.forgotPassword']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.forgotPassword']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.forgotPassword']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['users.forgotPassword']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersForgotPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersGetUsernameSuggestionQueryKey() {
  return ['api', '/api/v1/users.getUsernameSuggestion'] as const
}

export function getApiV1UsersGetUsernameSuggestionQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.getUsernameSuggestion']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersGetUsernameSuggestionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.getUsernameSuggestion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersGetUsernameSuggestion<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.getUsernameSuggestion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.getUsernameSuggestion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getUsernameSuggestion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getUsernameSuggestion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersGetUsernameSuggestionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.getUsernameSuggestion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersGetUsernameSuggestionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.getUsernameSuggestion'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1UsersGetAvatarSuggestionQueryKey() {
  return ['api', '/api/v1/users.getAvatarSuggestion'] as const
}

export function getApiV1UsersGetAvatarSuggestionQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.getAvatarSuggestion']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersGetAvatarSuggestionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.getAvatarSuggestion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersGetAvatarSuggestion<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.getAvatarSuggestion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.getAvatarSuggestion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getAvatarSuggestion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getAvatarSuggestion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersGetAvatarSuggestionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.getAvatarSuggestion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersGetAvatarSuggestionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.getAvatarSuggestion'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1UsersCheckUsernameAvailabilityQueryKey(
  options: Parameters<(typeof client.api.v1)['users.checkUsernameAvailability']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.checkUsernameAvailability', keyArgs] as const
}

export function getApiV1UsersCheckUsernameAvailabilityQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.checkUsernameAvailability']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersCheckUsernameAvailabilityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.checkUsernameAvailability'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersCheckUsernameAvailability<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.checkUsernameAvailability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.checkUsernameAvailability']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.checkUsernameAvailability']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.checkUsernameAvailability']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersCheckUsernameAvailabilityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.checkUsernameAvailability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersCheckUsernameAvailabilityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.checkUsernameAvailability'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersGeneratePersonalAccessTokenMutationKey() {
  return ['api', '/api/v1/users.generatePersonalAccessToken', 'POST'] as const
}

export function getPostApiV1UsersGeneratePersonalAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['users.generatePersonalAccessToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.generatePersonalAccessToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.generatePersonalAccessToken']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.generatePersonalAccessToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersGeneratePersonalAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.generatePersonalAccessToken'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersGeneratePersonalAccessToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['users.generatePersonalAccessToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['users.generatePersonalAccessToken']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.generatePersonalAccessToken']['post']>[0]
            options: Parameters<
              (typeof client.api.v1)['users.generatePersonalAccessToken']['post']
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
  const mutationDefaults = getPostApiV1UsersGeneratePersonalAccessTokenMutationOptions<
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

export function getPostApiV1UsersRegeneratePersonalAccessTokenMutationKey() {
  return ['api', '/api/v1/users.regeneratePersonalAccessToken', 'POST'] as const
}

export function getPostApiV1UsersRegeneratePersonalAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['users.regeneratePersonalAccessToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.regeneratePersonalAccessToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.regeneratePersonalAccessToken']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.regeneratePersonalAccessToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRegeneratePersonalAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.regeneratePersonalAccessToken'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRegeneratePersonalAccessToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['users.regeneratePersonalAccessToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1)['users.regeneratePersonalAccessToken']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.v1)['users.regeneratePersonalAccessToken']['post']
            >[0]
            options: Parameters<
              (typeof client.api.v1)['users.regeneratePersonalAccessToken']['post']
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
  const mutationDefaults = getPostApiV1UsersRegeneratePersonalAccessTokenMutationOptions<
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

export function getApiV1UsersGetPersonalAccessTokensQueryKey() {
  return ['api', '/api/v1/users.getPersonalAccessTokens'] as const
}

export function getApiV1UsersGetPersonalAccessTokensQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.getPersonalAccessTokens']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersGetPersonalAccessTokensQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.getPersonalAccessTokens'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersGetPersonalAccessTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.getPersonalAccessTokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.getPersonalAccessTokens']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getPersonalAccessTokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.getPersonalAccessTokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersGetPersonalAccessTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.getPersonalAccessTokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersGetPersonalAccessTokensQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.getPersonalAccessTokens'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersRemovePersonalAccessTokenMutationKey() {
  return ['api', '/api/v1/users.removePersonalAccessToken', 'POST'] as const
}

export function getPostApiV1UsersRemovePersonalAccessTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.removePersonalAccessToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.removePersonalAccessToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.removePersonalAccessToken']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.removePersonalAccessToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRemovePersonalAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.removePersonalAccessToken'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRemovePersonalAccessToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.removePersonalAccessToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.removePersonalAccessToken']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.removePersonalAccessToken']['post']>[0]
            options: Parameters<
              (typeof client.api.v1)['users.removePersonalAccessToken']['post']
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
  const mutationDefaults = getPostApiV1UsersRemovePersonalAccessTokenMutationOptions<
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

export function getApiV1UsersRequestDataDownloadQueryKey(
  options: Parameters<(typeof client.api.v1)['users.requestDataDownload']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.requestDataDownload', keyArgs] as const
}

export function getApiV1UsersRequestDataDownloadQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.requestDataDownload']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersRequestDataDownloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.requestDataDownload'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersRequestDataDownload<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.requestDataDownload']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.requestDataDownload']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.requestDataDownload']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.requestDataDownload']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersRequestDataDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.requestDataDownload']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersRequestDataDownloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.requestDataDownload'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersLogoutOtherClientsMutationKey() {
  return ['api', '/api/v1/users.logoutOtherClients', 'POST'] as const
}

export function getPostApiV1UsersLogoutOtherClientsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.logoutOtherClients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.logoutOtherClients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['users.logoutOtherClients']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.logoutOtherClients']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersLogoutOtherClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.logoutOtherClients'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersLogoutOtherClients<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.logoutOtherClients']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.logoutOtherClients']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.v1)['users.logoutOtherClients']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.logoutOtherClients']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersLogoutOtherClientsMutationOptions<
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

export function getApiV1UsersAutocompleteQueryKey(
  options: Parameters<(typeof client.api.v1)['users.autocomplete']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.autocomplete', keyArgs] as const
}

export function getApiV1UsersAutocompleteQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.autocomplete']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersAutocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.autocomplete'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersAutocomplete<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.autocomplete']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.autocomplete']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.autocomplete']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.autocomplete']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersAutocompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.autocomplete']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersAutocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.autocomplete'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersRemoveOtherTokensMutationKey() {
  return ['api', '/api/v1/users.removeOtherTokens', 'POST'] as const
}

export function getPostApiV1UsersRemoveOtherTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.removeOtherTokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.removeOtherTokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['users.removeOtherTokens']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.removeOtherTokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRemoveOtherTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.removeOtherTokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRemoveOtherTokens<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.removeOtherTokens']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.removeOtherTokens']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.v1)['users.removeOtherTokens']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.removeOtherTokens']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersRemoveOtherTokensMutationOptions<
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

export function getPostApiV1UsersResetE2EKeyMutationKey() {
  return ['api', '/api/v1/users.resetE2EKey', 'POST'] as const
}

export function getPostApiV1UsersResetE2EKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.resetE2EKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.resetE2EKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.resetE2EKey']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.resetE2EKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersResetE2EKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.resetE2EKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersResetE2EKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.resetE2EKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.resetE2EKey']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.resetE2EKey']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.resetE2EKey']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersResetE2EKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersResetTOTPMutationKey() {
  return ['api', '/api/v1/users.resetTOTP', 'POST'] as const
}

export function getPostApiV1UsersResetTOTPMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.resetTOTP']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.resetTOTP']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.resetTOTP']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.resetTOTP']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersResetTOTPMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.resetTOTP'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersResetTOTP<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.resetTOTP']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.resetTOTP']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.resetTOTP']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.resetTOTP']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersResetTOTPMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersListTeamsQueryKey(
  options: Parameters<(typeof client.api.v1)['users.listTeams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.listTeams', keyArgs] as const
}

export function getApiV1UsersListTeamsQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.listTeams']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersListTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.listTeams'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersListTeams<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.listTeams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.listTeams']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.listTeams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.listTeams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersListTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.listTeams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersListTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.listTeams'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1ModerationReportUserMutationKey() {
  return ['api', '/api/v1/moderation.reportUser', 'POST'] as const
}

export function getPostApiV1ModerationReportUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['moderation.reportUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['moderation.reportUser']['post']>[0]
      options: Parameters<(typeof client.api.v1)['moderation.reportUser']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ModerationReportUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['moderation.reportUser'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ModerationReportUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['moderation.reportUser']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['moderation.reportUser']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['moderation.reportUser']['post']>[0]
            options: Parameters<(typeof client.api.v1)['moderation.reportUser']['post']>[1]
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
  const mutationDefaults = getPostApiV1ModerationReportUserMutationOptions<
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

export function getPostApiV1UsersLogoutMutationKey() {
  return ['api', '/api/v1/users.logout', 'POST'] as const
}

export function getPostApiV1UsersLogoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.logout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.logout']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.logout']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.logout']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.logout'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersLogout<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.logout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.logout']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.logout']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.logout']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LdapSyncNowMutationKey() {
  return ['api', '/api/v1/ldap.syncNow', 'POST'] as const
}

export function getPostApiV1LdapSyncNowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ldap.syncNow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ldap.syncNow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['ldap.syncNow']['post']>[0]
      options: Parameters<(typeof client.api.v1)['ldap.syncNow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LdapSyncNowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['ldap.syncNow'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LdapSyncNow<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ldap.syncNow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['ldap.syncNow']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.v1)['ldap.syncNow']['post']>[0]
            options: Parameters<(typeof client.api.v1)['ldap.syncNow']['post']>[1]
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
  const mutationDefaults = getPostApiV1LdapSyncNowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LdapTestConnectionMutationKey() {
  return ['api', '/api/v1/ldap.testConnection', 'POST'] as const
}

export function getPostApiV1LdapTestConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ldap.testConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ldap.testConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['ldap.testConnection']['post']>[0]
      options: Parameters<(typeof client.api.v1)['ldap.testConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LdapTestConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['ldap.testConnection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LdapTestConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ldap.testConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['ldap.testConnection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.v1)['ldap.testConnection']['post']>[0]
            options: Parameters<(typeof client.api.v1)['ldap.testConnection']['post']>[1]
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
  const mutationDefaults = getPostApiV1LdapTestConnectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LdapTestSearchMutationKey() {
  return ['api', '/api/v1/ldap.testSearch', 'POST'] as const
}

export function getPostApiV1LdapTestSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ldap.testSearch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['ldap.testSearch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['ldap.testSearch']['post']>[0]
      options: Parameters<(typeof client.api.v1)['ldap.testSearch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LdapTestSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['ldap.testSearch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LdapTestSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['ldap.testSearch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['ldap.testSearch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['ldap.testSearch']['post']>[0]
            options: Parameters<(typeof client.api.v1)['ldap.testSearch']['post']>[1]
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
  const mutationDefaults = getPostApiV1LdapTestSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AvatarSubjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.avatar>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.avatar>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/avatar/{subject}', toValue(params), keyArgs] as const
}

export function getApiV1AvatarSubjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.avatar>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.avatar>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AvatarSubjectQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .avatar(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AvatarSubject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.avatar>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.avatar>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.avatar>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.avatar>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.avatar>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AvatarSubjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.avatar>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AvatarSubjectQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .avatar(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1UsersSendWelcomeEmailMutationKey() {
  return ['api', '/api/v1/users.sendWelcomeEmail', 'POST'] as const
}

export function getPostApiV1UsersSendWelcomeEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.sendWelcomeEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.sendWelcomeEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.sendWelcomeEmail']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.sendWelcomeEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersSendWelcomeEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.sendWelcomeEmail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersSendWelcomeEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.sendWelcomeEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.sendWelcomeEmail']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.sendWelcomeEmail']['post']>[0]
            options: Parameters<(typeof client.api.v1)['users.sendWelcomeEmail']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersSendWelcomeEmailMutationOptions<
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

export function getPostApiV1SendInvitationEmailMutationKey() {
  return ['api', '/api/v1/sendInvitationEmail', 'POST'] as const
}

export function getPostApiV1SendInvitationEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.sendInvitationEmail.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sendInvitationEmail.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.sendInvitationEmail.post>[0]
      options: Parameters<typeof client.api.v1.sendInvitationEmail.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SendInvitationEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.sendInvitationEmail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SendInvitationEmail<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.sendInvitationEmail.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.sendInvitationEmail.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.sendInvitationEmail.post>[0]
            options: Parameters<typeof client.api.v1.sendInvitationEmail.post>[1]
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
  const mutationDefaults = getPostApiV1SendInvitationEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersSendConfirmationEmailMutationKey() {
  return ['api', '/api/v1/users.sendConfirmationEmail', 'POST'] as const
}

export function getPostApiV1UsersSendConfirmationEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.sendConfirmationEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.sendConfirmationEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.sendConfirmationEmail']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['users.sendConfirmationEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersSendConfirmationEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.sendConfirmationEmail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersSendConfirmationEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.sendConfirmationEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.sendConfirmationEmail']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.sendConfirmationEmail']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['users.sendConfirmationEmail']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersSendConfirmationEmailMutationOptions<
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

export function getPostApiV1UsersVerifyEmailMutationKey() {
  return ['api', '/api/v1/users.verifyEmail', 'POST'] as const
}

export function getPostApiV1UsersVerifyEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.verifyEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.verifyEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.verifyEmail']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['users.verifyEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.verifyEmail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersVerifyEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.verifyEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.verifyEmail']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['users.verifyEmail']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['users.verifyEmail']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersVerifyEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersListByStatusQueryKey(
  options: Parameters<(typeof client.api.v1)['users.listByStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users.listByStatus', keyArgs] as const
}

export function getApiV1UsersListByStatusQueryOptions(
  options: Parameters<(typeof client.api.v1)['users.listByStatus']['get']>[0],
) {
  return {
    queryKey: getApiV1UsersListByStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['users.listByStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersListByStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.listByStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.listByStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.listByStatus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['users.listByStatus']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersListByStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.listByStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersListByStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['users.listByStatus'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1SamlParseMetadataMutationKey() {
  return ['api', '/api/v1/saml.parseMetadata', 'POST'] as const
}

export function getPostApiV1SamlParseMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['saml.parseMetadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['saml.parseMetadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['saml.parseMetadata']['post']>[0]
      options: Parameters<(typeof client.api.v1)['saml.parseMetadata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SamlParseMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['saml.parseMetadata'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SamlParseMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['saml.parseMetadata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['saml.parseMetadata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['saml.parseMetadata']['post']>[0]
            options: Parameters<(typeof client.api.v1)['saml.parseMetadata']['post']>[1]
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
  const mutationDefaults = getPostApiV1SamlParseMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
