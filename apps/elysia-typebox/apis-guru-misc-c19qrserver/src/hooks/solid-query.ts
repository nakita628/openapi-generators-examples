import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getChangePasswordKey() {
  return ['changePassword'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getRequestPasswordResetKey() {
  return ['requestPasswordReset'] as const
}

export function getSigninKey() {
  return ['signin'] as const
}

export function getSigninsKey() {
  return ['signins'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVerifyPasswordChangeKey() {
  return ['verifyPasswordChange'] as const
}

export function getPostChangePasswordMutationKey() {
  return ['changePassword', '/changePassword', 'POST'] as const
}

export function getPostChangePasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.changePassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.changePassword.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.changePassword.post>[0]
      options?: Parameters<typeof client.changePassword.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changePassword.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChangePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.changePassword.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.changePassword.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.changePassword.post>[0]
            options?: Parameters<typeof client.changePassword.post>[1]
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
    const mutationDefaults = getPostChangePasswordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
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
    const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLogoutMutationKey() {
  return ['logout', '/logout', 'POST'] as const
}

export function getPostLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.logout.post>[0]
      options?: Parameters<typeof client.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.logout.post>[0]
            options?: Parameters<typeof client.logout.post>[1]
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
    const mutationDefaults = getPostLogoutMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRequestPasswordResetMutationKey() {
  return ['requestPasswordReset', '/requestPasswordReset', 'POST'] as const
}

export function getPostRequestPasswordResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.requestPasswordReset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.requestPasswordReset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.requestPasswordReset.post>[0]
      options?: Parameters<typeof client.requestPasswordReset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requestPasswordReset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRequestPasswordReset<
  TError = Exclude<Awaited<ReturnType<typeof client.requestPasswordReset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.requestPasswordReset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.requestPasswordReset.post>[0]
            options?: Parameters<typeof client.requestPasswordReset.post>[1]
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
    const mutationDefaults = getPostRequestPasswordResetMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSigninMutationKey() {
  return ['signin', '/signin', 'POST'] as const
}

export function getPostSigninMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signin.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.signin.post>[0]
      options?: Parameters<typeof client.signin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSigninMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignin<
  TError = Exclude<Awaited<ReturnType<typeof client.signin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.signin.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.signin.post>[0]
            options?: Parameters<typeof client.signin.post>[1]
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
    const mutationDefaults = getPostSigninMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSigninSigninIdQueryKey(params: Parameters<typeof client.signin>[0]) {
  return ['signin', '/signin/{signinId}', params] as const
}

export function getSigninSigninIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signin>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.signin>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.signin>[0],
  options?: Parameters<ReturnType<typeof client.signin>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.signin>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSigninSigninIdQueryKey>
  >({
    queryKey: getSigninSigninIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .signin(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSigninSigninId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.signin>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.signin>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.signin>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.signin>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSigninSigninIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.signin>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSigninSigninIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutSigninSigninIdMutationKey() {
  return ['signin', '/signin/{signinId}', 'PUT'] as const
}

export function getPutSigninSigninIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.signin>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signin>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.signin>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.signin>['put']>[0]
      options?: Parameters<ReturnType<typeof client.signin>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSigninSigninIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signin(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSigninSigninId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.signin>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.signin>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.signin>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.signin>['put']>[0]
            options?: Parameters<ReturnType<typeof client.signin>['put']>[1]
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
    const mutationDefaults = getPutSigninSigninIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSigninSigninIdMutationKey() {
  return ['signin', '/signin/{signinId}', 'DELETE'] as const
}

export function getDeleteSigninSigninIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.signin>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.signin>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.signin>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.signin>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.signin>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSigninSigninIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signin(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSigninSigninId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.signin>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.signin>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.signin>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.signin>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.signin>['delete']>[1]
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
    const mutationDefaults = getDeleteSigninSigninIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSigninsQueryKey(options?: Parameters<typeof client.signins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['signins', '/signins', keyArgs] as const
}

export function getSigninsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.signins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.signins.get>>['error'], null>,
>(options?: Parameters<typeof client.signins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.signins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSigninsQueryKey>
  >({
    queryKey: getSigninsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.signins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSignins<
  TData = Extract<Awaited<ReturnType<typeof client.signins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.signins.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.signins.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSigninsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.signins.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSigninsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostUserMutationKey() {
  return ['user', '/user', 'POST'] as const
}

export function getPostUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.post>[0]
      options?: Parameters<typeof client.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.post>[0]
            options?: Parameters<typeof client.user.post>[1]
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
    const mutationDefaults = getPostUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserUserIdQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}', params] as const
}

export function getUserUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdQueryKey>
  >({
    queryKey: getUserUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteUserUserIdMutationKey() {
  return ['user', '/user/{userId}', 'DELETE'] as const
}

export function getDeleteUserUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user>['delete']>[1]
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
    const mutationDefaults = getDeleteUserUserIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVerifyPasswordChangeMutationKey() {
  return ['verifyPasswordChange', '/verifyPasswordChange', 'POST'] as const
}

export function getPostVerifyPasswordChangeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verifyPasswordChange.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verifyPasswordChange.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verifyPasswordChange.post>[0]
      options?: Parameters<typeof client.verifyPasswordChange.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifyPasswordChangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifyPasswordChange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVerifyPasswordChange<
  TError = Exclude<Awaited<ReturnType<typeof client.verifyPasswordChange.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.verifyPasswordChange.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.verifyPasswordChange.post>[0]
            options?: Parameters<typeof client.verifyPasswordChange.post>[1]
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
    const mutationDefaults = getPostVerifyPasswordChangeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
