import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1UsersQueryKey(options?: Parameters<typeof client.api.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users', keyArgs] as const
}

export function getApiV1UsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersQueryKey>
  >({
    queryKey: getApiV1UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1UsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1UsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1UsersMutationKey() {
  return ['api', '/api/v1/users', 'POST'] as const
}

export function getPostApiV1UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.post>[0]
      options?: Parameters<typeof client.api.v1.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.users.post>[0]
            options?: Parameters<typeof client.api.v1.users.post>[1]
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
    const mutationDefaults = getPostApiV1UsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1UsersMeQueryKey() {
  return ['api', '/api/v1/users/me'] as const
}

export function getApiV1UsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeQueryKey>
  >({
    queryKey: getApiV1UsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1UsersMeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1UsersMeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1UsersUserIdQueryKey(params: Parameters<typeof client.api.v1.users>[0]) {
  return ['api', '/api/v1/users/{userId}', params] as const
}

export function getApiV1UsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersUserIdQueryKey>
  >({
    queryKey: getApiV1UsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1UsersUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1UsersUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1UsersUserIdMutationKey() {
  return ['api', '/api/v1/users/{userId}', 'PUT'] as const
}

export function getPutApiV1UsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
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
    const mutationDefaults = getPutApiV1UsersUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1UsersUserIdAppLinksQueryKey(
  params: Parameters<typeof client.api.v1.users>[0],
) {
  return ['api', '/api/v1/users/{userId}/appLinks', params] as const
}

export function getApiV1UsersUserIdAppLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users>['appLinks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersUserIdAppLinksQueryKey>
  >({
    queryKey: getApiV1UsersUserIdAppLinksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .appLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1UsersUserIdAppLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['appLinks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1UsersUserIdAppLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['appLinks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1UsersUserIdAppLinksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1UsersUserIdCredentialsChangePasswordMutationKey() {
  return ['api', '/api/v1/users/{userId}/credentials/change_password', 'POST'] as const
}

export function getPostApiV1UsersUserIdCredentialsChangePasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdCredentialsChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .credentials.change_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdCredentialsChangePassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['credentials']['change_password']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdCredentialsChangePasswordMutationOptions<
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

export function getPostApiV1UsersUserIdCredentialsChangeRecoveryQuestionMutationKey() {
  return ['api', '/api/v1/users/{userId}/credentials/change_recovery_question', 'POST'] as const
}

export function getPostApiV1UsersUserIdCredentialsChangeRecoveryQuestionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdCredentialsChangeRecoveryQuestionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .credentials.change_recovery_question.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdCredentialsChangeRecoveryQuestion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.users>['credentials']['change_recovery_question']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.users
                >['credentials']['change_recovery_question']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.v1.users
              >['credentials']['change_recovery_question']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.users
              >['credentials']['change_recovery_question']['post']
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
      getPostApiV1UsersUserIdCredentialsChangeRecoveryQuestionMutationOptions<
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

export function getPostApiV1UsersUserIdCredentialsForgotPasswordMutationKey() {
  return ['api', '/api/v1/users/{userId}/credentials/forgot_password', 'POST'] as const
}

export function getPostApiV1UsersUserIdCredentialsForgotPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdCredentialsForgotPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .credentials.forgot_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdCredentialsForgotPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['credentials']['forgot_password']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdCredentialsForgotPasswordMutationOptions<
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

export function getApiV1UsersUserIdGroupsQueryKey(
  params: Parameters<typeof client.api.v1.users>[0],
) {
  return ['api', '/api/v1/users/{userId}/groups', params] as const
}

export function getApiV1UsersUserIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.users>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersUserIdGroupsQueryKey>
  >({
    queryKey: getApiV1UsersUserIdGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1UsersUserIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1UsersUserIdGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1UsersUserIdGroupsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1UsersUserIdLifecycleActivateMutationKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/activate', 'POST'] as const
}

export function getPostApiV1UsersUserIdLifecycleActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdLifecycleActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .lifecycle.activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdLifecycleActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['activate']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdLifecycleActivateMutationOptions<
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

export function getPostApiV1UsersUserIdLifecycleDeactivateMutationKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/deactivate', 'POST'] as const
}

export function getPostApiV1UsersUserIdLifecycleDeactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdLifecycleDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .lifecycle.deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdLifecycleDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['deactivate']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdLifecycleDeactivateMutationOptions<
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

export function getPostApiV1UsersUserIdLifecycleExpirePasswordMutationKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/expire_password', 'POST'] as const
}

export function getPostApiV1UsersUserIdLifecycleExpirePasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdLifecycleExpirePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .lifecycle.expire_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdLifecycleExpirePassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['expire_password']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdLifecycleExpirePasswordMutationOptions<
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

export function getPostApiV1UsersUserIdLifecycleResetFactorsMutationKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/reset_factors', 'POST'] as const
}

export function getPostApiV1UsersUserIdLifecycleResetFactorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdLifecycleResetFactorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .lifecycle.reset_factors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdLifecycleResetFactors<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['reset_factors']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdLifecycleResetFactorsMutationOptions<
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

export function getPostApiV1UsersUserIdLifecycleResetPasswordMutationKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/reset_password', 'POST'] as const
}

export function getPostApiV1UsersUserIdLifecycleResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdLifecycleResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .lifecycle.reset_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdLifecycleResetPassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['reset_password']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdLifecycleResetPasswordMutationOptions<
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

export function getPostApiV1UsersUserIdLifecycleSuspendMutationKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/suspend', 'POST'] as const
}

export function getPostApiV1UsersUserIdLifecycleSuspendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdLifecycleSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .lifecycle.suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdLifecycleSuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['suspend']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdLifecycleSuspendMutationOptions<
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

export function getPostApiV1UsersUserIdLifecycleUnlockMutationKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/unlock', 'POST'] as const
}

export function getPostApiV1UsersUserIdLifecycleUnlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdLifecycleUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(params).lifecycle.unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdLifecycleUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['unlock']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdLifecycleUnlockMutationOptions<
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

export function getPostApiV1UsersUserIdLifecycleUnsuspendMutationKey() {
  return ['api', '/api/v1/users/{userId}/lifecycle/unsuspend', 'POST'] as const
}

export function getPostApiV1UsersUserIdLifecycleUnsuspendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserIdLifecycleUnsuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(params)
        .lifecycle.unsuspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1UsersUserIdLifecycleUnsuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.users>['lifecycle']['unsuspend']['post']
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
    const mutationDefaults = getPostApiV1UsersUserIdLifecycleUnsuspendMutationOptions<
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

export function getDeleteApiV1UsersUserIdSessionsMutationKey() {
  return ['api', '/api/v1/users/{userId}/sessions', 'DELETE'] as const
}

export function getDeleteApiV1UsersUserIdSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['sessions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['sessions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersUserIdSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(params).sessions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1UsersUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['sessions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['sessions']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.users>['sessions']['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1UsersUserIdSessionsMutationOptions<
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
