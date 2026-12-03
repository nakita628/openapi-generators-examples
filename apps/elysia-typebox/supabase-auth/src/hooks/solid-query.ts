import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getAuthorizeKey() {
  return ['authorize'] as const
}

export function getCallbackKey() {
  return ['callback'] as const
}

export function getFactorsKey() {
  return ['factors'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getInviteKey() {
  return ['invite'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getMagiclinkKey() {
  return ['magiclink'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getOtpKey() {
  return ['otp'] as const
}

export function getReauthenticateKey() {
  return ['reauthenticate'] as const
}

export function getRecoverKey() {
  return ['recover'] as const
}

export function getResendKey() {
  return ['resend'] as const
}

export function getSamlKey() {
  return ['saml'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getSignupKey() {
  return ['signup'] as const
}

export function getSsoKey() {
  return ['sso'] as const
}

export function getTokenKey() {
  return ['token'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getVerifyKey() {
  return ['verify'] as const
}

export function getPostTokenMutationKey() {
  return ['token', '/token', 'POST'] as const
}

export function getPostTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.token.post>[0]
      options: Parameters<typeof client.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostToken<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.token.post>[0]
            options: Parameters<typeof client.token.post>[1]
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
    const mutationDefaults = getPostTokenMutationOptions<TError, TOnMutateResult>()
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

export function getVerifyQueryKey(options: Parameters<typeof client.verify.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['verify', '/verify', keyArgs] as const
}

export function getVerifyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.verify.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verify.get>>['error'], null>,
>(options: Parameters<typeof client.verify.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.verify.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVerifyQueryKey>
  >({
    queryKey: getVerifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.verify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVerify<
  TData = Extract<Awaited<ReturnType<typeof client.verify.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.verify.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.verify.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVerifyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.verify.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getVerifyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVerifyMutationKey() {
  return ['verify', '/verify', 'POST'] as const
}

export function getPostVerifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.verify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.verify.post>[0]
      options?: Parameters<typeof client.verify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVerify<
  TError = Exclude<Awaited<ReturnType<typeof client.verify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.verify.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.verify.post>[0]
            options?: Parameters<typeof client.verify.post>[1]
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
    const mutationDefaults = getPostVerifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthorizeQueryKey(options: Parameters<typeof client.authorize.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authorize', '/authorize', keyArgs] as const
}

export function getAuthorizeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.get>>['error'], null>,
>(options: Parameters<typeof client.authorize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthorizeQueryKey>
  >({
    queryKey: getAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorize.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.authorize.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthorizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.authorize.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuthorizeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSignupMutationKey() {
  return ['signup', '/signup', 'POST'] as const
}

export function getPostSignupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.signup.post>[0]
      options?: Parameters<typeof client.signup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.signup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.signup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.signup.post>[0]
            options?: Parameters<typeof client.signup.post>[1]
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
    const mutationDefaults = getPostSignupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRecoverMutationKey() {
  return ['recover', '/recover', 'POST'] as const
}

export function getPostRecoverMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recover.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recover.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recover.post>[0]
      options?: Parameters<typeof client.recover.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRecover<
  TError = Exclude<Awaited<ReturnType<typeof client.recover.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recover.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recover.post>[0]
            options?: Parameters<typeof client.recover.post>[1]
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
    const mutationDefaults = getPostRecoverMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostResendMutationKey() {
  return ['resend', '/resend', 'POST'] as const
}

export function getPostResendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resend.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.resend.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.resend.post>[0]
      options?: Parameters<typeof client.resend.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostResend<
  TError = Exclude<Awaited<ReturnType<typeof client.resend.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.resend.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.resend.post>[0]
            options?: Parameters<typeof client.resend.post>[1]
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
    const mutationDefaults = getPostResendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMagiclinkMutationKey() {
  return ['magiclink', '/magiclink', 'POST'] as const
}

export function getPostMagiclinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.magiclink.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.magiclink.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.magiclink.post>[0]
      options?: Parameters<typeof client.magiclink.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMagiclinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.magiclink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMagiclink<
  TError = Exclude<Awaited<ReturnType<typeof client.magiclink.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.magiclink.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.magiclink.post>[0]
            options?: Parameters<typeof client.magiclink.post>[1]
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
    const mutationDefaults = getPostMagiclinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOtpMutationKey() {
  return ['otp', '/otp', 'POST'] as const
}

export function getPostOtpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.otp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.otp.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.otp.post>[0]
      options?: Parameters<typeof client.otp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.otp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOtp<
  TError = Exclude<Awaited<ReturnType<typeof client.otp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.otp.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.otp.post>[0]
            options?: Parameters<typeof client.otp.post>[1]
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
    const mutationDefaults = getPostOtpMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserQueryKey() {
  return ['user', '/user'] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutUserMutationKey() {
  return ['user', '/user', 'PUT'] as const
}

export function getPutUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.put>[0]
      options?: Parameters<typeof client.user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.user.put>[0]
            options?: Parameters<typeof client.user.put>[1]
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
    const mutationDefaults = getPutUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUserIdentitiesAuthorizeQueryKey(
  options: Parameters<typeof client.user.identities.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/identities/authorize', keyArgs] as const
}

export function getUserIdentitiesAuthorizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.identities.authorize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.identities.authorize.get>>['error'], null>,
>(options: Parameters<typeof client.user.identities.authorize.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.identities.authorize.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdentitiesAuthorizeQueryKey>
  >({
    queryKey: getUserIdentitiesAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.identities.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserIdentitiesAuthorize<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.identities.authorize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.identities.authorize.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.identities.authorize.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserIdentitiesAuthorizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.user.identities.authorize.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUserIdentitiesAuthorizeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteUserIdentitiesIdentityIdMutationKey() {
  return ['user', '/user/identities/{identityId}', 'DELETE'] as const
}

export function getDeleteUserIdentitiesIdentityIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.identities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.identities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.user.identities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserIdentitiesIdentityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.identities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserIdentitiesIdentityId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.user.identities>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user.identities>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.user.identities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.identities>['delete']>[1]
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
    const mutationDefaults = getDeleteUserIdentitiesIdentityIdMutationOptions<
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

export function getUserOauthGrantsQueryKey() {
  return ['user', '/user/oauth/grants'] as const
}

export function getUserOauthGrantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.oauth.grants.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.oauth.grants.get>>['error'], null>,
>(options?: Parameters<typeof client.user.oauth.grants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.oauth.grants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserOauthGrantsQueryKey>
  >({
    queryKey: getUserOauthGrantsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.oauth.grants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUserOauthGrants<
  TData = Extract<
    Awaited<ReturnType<typeof client.user.oauth.grants.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.oauth.grants.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.oauth.grants.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUserOauthGrantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.oauth.grants.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUserOauthGrantsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteUserOauthGrantsMutationKey() {
  return ['user', '/user/oauth/grants', 'DELETE'] as const
}

export function getDeleteUserOauthGrantsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.oauth.grants.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.oauth.grants.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.oauth.grants.delete>[0]
      options: Parameters<typeof client.user.oauth.grants.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserOauthGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.oauth.grants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUserOauthGrants<
  TError = Exclude<Awaited<ReturnType<typeof client.user.oauth.grants.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.user.oauth.grants.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.user.oauth.grants.delete>[0]
            options: Parameters<typeof client.user.oauth.grants.delete>[1]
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
    const mutationDefaults = getDeleteUserOauthGrantsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostReauthenticateMutationKey() {
  return ['reauthenticate', '/reauthenticate', 'POST'] as const
}

export function getPostReauthenticateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reauthenticate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reauthenticate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.reauthenticate.post>[0]
      options?: Parameters<typeof client.reauthenticate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReauthenticateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reauthenticate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReauthenticate<
  TError = Exclude<Awaited<ReturnType<typeof client.reauthenticate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reauthenticate.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.reauthenticate.post>[0]
            options?: Parameters<typeof client.reauthenticate.post>[1]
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
    const mutationDefaults = getPostReauthenticateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFactorsMutationKey() {
  return ['factors', '/factors', 'POST'] as const
}

export function getPostFactorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.factors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.factors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.factors.post>[0]
      options?: Parameters<typeof client.factors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFactorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.factors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFactors<
  TError = Exclude<Awaited<ReturnType<typeof client.factors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.factors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.factors.post>[0]
            options?: Parameters<typeof client.factors.post>[1]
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
    const mutationDefaults = getPostFactorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFactorsFactorIdChallengeMutationKey() {
  return ['factors', '/factors/{factorId}/challenge', 'POST'] as const
}

export function getPostFactorsFactorIdChallengeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.factors>['challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.factors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.factors>['challenge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.factors>['challenge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.factors>['challenge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFactorsFactorIdChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.factors(params).challenge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFactorsFactorIdChallenge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.factors>['challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.factors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.factors>['challenge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.factors>['challenge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.factors>['challenge']['post']>[1]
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
    const mutationDefaults = getPostFactorsFactorIdChallengeMutationOptions<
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

export function getPostFactorsFactorIdVerifyMutationKey() {
  return ['factors', '/factors/{factorId}/verify', 'POST'] as const
}

export function getPostFactorsFactorIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.factors>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.factors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.factors>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.factors>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.factors>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFactorsFactorIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.factors(params).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFactorsFactorIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.factors>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.factors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.factors>['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.factors>['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.factors>['verify']['post']>[1]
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
    const mutationDefaults = getPostFactorsFactorIdVerifyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFactorsFactorIdMutationKey() {
  return ['factors', '/factors/{factorId}', 'DELETE'] as const
}

export function getDeleteFactorsFactorIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.factors>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.factors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.factors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.factors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.factors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFactorsFactorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.factors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFactorsFactorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.factors>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.factors>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.factors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.factors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.factors>['delete']>[1]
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
    const mutationDefaults = getDeleteFactorsFactorIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getFactorsRecoveryCodesQueryKey() {
  return ['factors', '/factors/recovery-codes'] as const
}

export function getFactorsRecoveryCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.factors)['recovery-codes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.factors)['recovery-codes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFactorsRecoveryCodesQueryKey>
  >({
    queryKey: getFactorsRecoveryCodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.factors['recovery-codes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFactorsRecoveryCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.factors)['recovery-codes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFactorsRecoveryCodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.factors)['recovery-codes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFactorsRecoveryCodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostFactorsRecoveryCodesMutationKey() {
  return ['factors', '/factors/recovery-codes', 'POST'] as const
}

export function getPostFactorsRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.factors)['recovery-codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.factors)['recovery-codes']['post']>[0]
      options?: Parameters<(typeof client.factors)['recovery-codes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFactorsRecoveryCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.factors['recovery-codes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFactorsRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.factors)['recovery-codes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.factors)['recovery-codes']['post']>[0]
            options?: Parameters<(typeof client.factors)['recovery-codes']['post']>[1]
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
    const mutationDefaults = getPostFactorsRecoveryCodesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteFactorsRecoveryCodesMutationKey() {
  return ['factors', '/factors/recovery-codes', 'DELETE'] as const
}

export function getDeleteFactorsRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.factors)['recovery-codes']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.factors)['recovery-codes']['delete']>[0]
      options?: Parameters<(typeof client.factors)['recovery-codes']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFactorsRecoveryCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.factors['recovery-codes'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteFactorsRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.factors)['recovery-codes']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.factors)['recovery-codes']['delete']>[0]
            options?: Parameters<(typeof client.factors)['recovery-codes']['delete']>[1]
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
    const mutationDefaults = getDeleteFactorsRecoveryCodesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFactorsRecoveryCodesVerifyMutationKey() {
  return ['factors', '/factors/recovery-codes/verify', 'POST'] as const
}

export function getPostFactorsRecoveryCodesVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.factors)['recovery-codes']['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.factors)['recovery-codes']['verify']['post']>[0]
      options?: Parameters<(typeof client.factors)['recovery-codes']['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFactorsRecoveryCodesVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.factors['recovery-codes'].verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFactorsRecoveryCodesVerify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.factors)['recovery-codes']['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.factors)['recovery-codes']['verify']['post']>[0]
            options?: Parameters<(typeof client.factors)['recovery-codes']['verify']['post']>[1]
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
    const mutationDefaults = getPostFactorsRecoveryCodesVerifyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFactorsRecoveryCodesRegenerateMutationKey() {
  return ['factors', '/factors/recovery-codes/regenerate', 'POST'] as const
}

export function getPostFactorsRecoveryCodesRegenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['regenerate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.factors)['recovery-codes']['regenerate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.factors)['recovery-codes']['regenerate']['post']>[0]
      options?: Parameters<(typeof client.factors)['recovery-codes']['regenerate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFactorsRecoveryCodesRegenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.factors['recovery-codes'].regenerate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFactorsRecoveryCodesRegenerate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.factors)['recovery-codes']['regenerate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.factors)['recovery-codes']['regenerate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.factors)['recovery-codes']['regenerate']['post']>[0]
            options?: Parameters<(typeof client.factors)['recovery-codes']['regenerate']['post']>[1]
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
    const mutationDefaults = getPostFactorsRecoveryCodesRegenerateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCallbackQueryKey() {
  return ['callback', '/callback'] as const
}

export function getCallbackQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.callback.get>>['error'], null>,
>(options?: Parameters<typeof client.callback.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.callback.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallbackQueryKey>
  >({
    queryKey: getCallbackQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.callback.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCallback<
  TData = Extract<Awaited<ReturnType<typeof client.callback.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.callback.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.callback.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCallbackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.callback.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCallbackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCallbackMutationKey() {
  return ['callback', '/callback', 'POST'] as const
}

export function getPostCallbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.callback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.callback.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.callback.post>[0]
      options?: Parameters<typeof client.callback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.callback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.callback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.callback.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.callback.post>[0]
            options?: Parameters<typeof client.callback.post>[1]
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
    const mutationDefaults = getPostCallbackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSsoMutationKey() {
  return ['sso', '/sso', 'POST'] as const
}

export function getPostSsoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sso.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sso.post>[0]
      options?: Parameters<typeof client.sso.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSsoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sso.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSso<
  TError = Exclude<Awaited<ReturnType<typeof client.sso.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sso.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sso.post>[0]
            options?: Parameters<typeof client.sso.post>[1]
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
    const mutationDefaults = getPostSsoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSamlMetadataQueryKey(options?: Parameters<typeof client.saml.metadata.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saml', '/saml/metadata', keyArgs] as const
}

export function getSamlMetadataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.saml.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saml.metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.saml.metadata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saml.metadata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSamlMetadataQueryKey>
  >({
    queryKey: getSamlMetadataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saml.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSamlMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.saml.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saml.metadata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.saml.metadata.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSamlMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saml.metadata.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSamlMetadataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSamlAcsMutationKey() {
  return ['saml', '/saml/acs', 'POST'] as const
}

export function getPostSamlAcsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saml.acs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saml.acs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.saml.acs.post>[0]
      options?: Parameters<typeof client.saml.acs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSamlAcsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saml.acs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSamlAcs<
  TError = Exclude<Awaited<ReturnType<typeof client.saml.acs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.saml.acs.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.saml.acs.post>[0]
            options?: Parameters<typeof client.saml.acs.post>[1]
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
    const mutationDefaults = getPostSamlAcsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInviteMutationKey() {
  return ['invite', '/invite', 'POST'] as const
}

export function getPostInviteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invite.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invite.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invite.post>[0]
      options?: Parameters<typeof client.invite.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInvite<
  TError = Exclude<Awaited<ReturnType<typeof client.invite.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.invite.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.invite.post>[0]
            options?: Parameters<typeof client.invite.post>[1]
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
    const mutationDefaults = getPostInviteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminGenerateLinkMutationKey() {
  return ['admin', '/admin/generate_link', 'POST'] as const
}

export function getPostAdminGenerateLinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.generate_link.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.generate_link.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.generate_link.post>[0]
      options?: Parameters<typeof client.admin.generate_link.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminGenerateLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.generate_link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminGenerateLink<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.generate_link.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.generate_link.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.generate_link.post>[0]
            options?: Parameters<typeof client.admin.generate_link.post>[1]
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
    const mutationDefaults = getPostAdminGenerateLinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminAuditQueryKey(options?: Parameters<typeof client.admin.audit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/audit', keyArgs] as const
}

export function getAdminAuditQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.audit.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.audit.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminAuditQueryKey>
  >({
    queryKey: getAdminAuditQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.audit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminAudit<
  TData = Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.audit.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.audit.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminAuditQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.audit.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminAuditQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAdminUsersQueryKey(options?: Parameters<typeof client.admin.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users', keyArgs] as const
}

export function getAdminUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersQueryKey>
  >({
    queryKey: getAdminUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsers<
  TData = Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.admin.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAdminUsersUserIdQueryKey(params: Parameters<typeof client.admin.users>[0]) {
  return ['admin', '/admin/users/{userId}', params] as const
}

export function getAdminUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersUserIdQueryKey>
  >({
    queryKey: getAdminUsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminUsersUserIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutAdminUsersUserIdMutationKey() {
  return ['admin', '/admin/users/{userId}', 'PUT'] as const
}

export function getPutAdminUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['put']>[1]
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
    const mutationDefaults = getPutAdminUsersUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminUsersUserIdMutationKey() {
  return ['admin', '/admin/users/{userId}', 'DELETE'] as const
}

export function getDeleteAdminUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['delete']>[1]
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
    const mutationDefaults = getDeleteAdminUsersUserIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminUsersUserIdFactorsQueryKey(
  params: Parameters<typeof client.admin.users>[0],
) {
  return ['admin', '/admin/users/{userId}/factors', params] as const
}

export function getAdminUsersUserIdFactorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['factors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: Parameters<ReturnType<typeof client.admin.users>['factors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['factors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersUserIdFactorsQueryKey>
  >({
    queryKey: getAdminUsersUserIdFactorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .users(params)
        .factors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminUsersUserIdFactors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['factors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['factors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.users>['factors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminUsersUserIdFactorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.users>['factors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminUsersUserIdFactorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAdminUsersUserIdFactorsFactorIdMutationKey() {
  return ['admin', '/admin/users/{userId}/factors/{factorId}', 'PUT'] as const
}

export function getPutAdminUsersUserIdFactorsFactorIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.users>['factors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.users>['factors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.users>['factors']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.admin.users>['factors']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.admin.users>['factors']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersUserIdFactorsFactorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params).factors(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminUsersUserIdFactorsFactorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.users>['factors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.users>['factors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.admin.users>['factors']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.admin.users>['factors']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.users>['factors']>['put']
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
    const mutationDefaults = getPutAdminUsersUserIdFactorsFactorIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminUsersUserIdFactorsFactorIdMutationKey() {
  return ['admin', '/admin/users/{userId}/factors/{factorId}', 'DELETE'] as const
}

export function getDeleteAdminUsersUserIdFactorsFactorIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.users>['factors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  params2: Parameters<ReturnType<typeof client.admin.users>['factors']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.users>['factors']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.admin.users>['factors']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.users>['factors']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminUsersUserIdFactorsFactorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .users(params)
        .factors(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminUsersUserIdFactorsFactorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.users>['factors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.users>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.users>['factors']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.admin.users>['factors']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.admin.users>['factors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.users>['factors']>['delete']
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
    const mutationDefaults = getDeleteAdminUsersUserIdFactorsFactorIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminSsoProvidersQueryKey() {
  return ['admin', '/admin/sso/providers'] as const
}

export function getAdminSsoProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.sso.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sso.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.sso.providers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.sso.providers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSsoProvidersQueryKey>
  >({
    queryKey: getAdminSsoProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.sso.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminSsoProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.sso.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sso.providers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.sso.providers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminSsoProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.sso.providers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminSsoProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminSsoProvidersMutationKey() {
  return ['admin', '/admin/sso/providers', 'POST'] as const
}

export function getPostAdminSsoProvidersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sso.providers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.sso.providers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.sso.providers.post>[0]
      options?: Parameters<typeof client.admin.sso.providers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminSsoProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.sso.providers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminSsoProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.sso.providers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.sso.providers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.sso.providers.post>[0]
            options?: Parameters<typeof client.admin.sso.providers.post>[1]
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
    const mutationDefaults = getPostAdminSsoProvidersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminSsoProvidersSsoProviderIdQueryKey(
  params: Parameters<typeof client.admin.sso.providers>[0],
) {
  return ['admin', '/admin/sso/providers/{ssoProviderId}', params] as const
}

export function getAdminSsoProvidersSsoProviderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.sso.providers>[0],
  options?: Parameters<ReturnType<typeof client.admin.sso.providers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSsoProvidersSsoProviderIdQueryKey>
  >({
    queryKey: getAdminSsoProvidersSsoProviderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.sso
        .providers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminSsoProvidersSsoProviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.sso.providers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminSsoProvidersSsoProviderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.sso.providers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminSsoProvidersSsoProviderIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAdminSsoProvidersSsoProviderIdMutationKey() {
  return ['admin', '/admin/sso/providers/{ssoProviderId}', 'PUT'] as const
}

export function getPutAdminSsoProvidersSsoProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.sso.providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.sso.providers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.sso.providers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminSsoProvidersSsoProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.sso.providers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminSsoProvidersSsoProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.sso.providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.sso.providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.sso.providers>['put']>[1]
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
    const mutationDefaults = getPutAdminSsoProvidersSsoProviderIdMutationOptions<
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

export function getDeleteAdminSsoProvidersSsoProviderIdMutationKey() {
  return ['admin', '/admin/sso/providers/{ssoProviderId}', 'DELETE'] as const
}

export function getDeleteAdminSsoProvidersSsoProviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.sso.providers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.sso.providers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.sso.providers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminSsoProvidersSsoProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.sso.providers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminSsoProvidersSsoProviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.sso.providers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sso.providers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.sso.providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.sso.providers>['delete']>[1]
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
    const mutationDefaults = getDeleteAdminSsoProvidersSsoProviderIdMutationOptions<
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

export function getAdminOauthClientsQueryKey(
  options?: Parameters<typeof client.admin.oauth.clients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/oauth/clients', keyArgs] as const
}

export function getAdminOauthClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth.clients.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.oauth.clients.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.oauth.clients.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOauthClientsQueryKey>
  >({
    queryKey: getAdminOauthClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.oauth.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminOauthClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.admin.oauth.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth.clients.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth.clients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminOauthClientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.oauth.clients.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminOauthClientsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminOauthClientsMutationKey() {
  return ['admin', '/admin/oauth/clients', 'POST'] as const
}

export function getPostAdminOauthClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.oauth.clients.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.oauth.clients.post>[0]
      options?: Parameters<typeof client.admin.oauth.clients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOauthClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth.clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminOauthClients<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.oauth.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.admin.oauth.clients.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.admin.oauth.clients.post>[0]
            options?: Parameters<typeof client.admin.oauth.clients.post>[1]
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
    const mutationDefaults = getPostAdminOauthClientsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminOauthClientsClientIdQueryKey(
  params: Parameters<typeof client.admin.oauth.clients>[0],
) {
  return ['admin', '/admin/oauth/clients/{client_id}', params] as const
}

export function getAdminOauthClientsClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.oauth.clients>[0],
  options?: Parameters<ReturnType<typeof client.admin.oauth.clients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminOauthClientsClientIdQueryKey>
  >({
    queryKey: getAdminOauthClientsClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.oauth
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminOauthClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.oauth.clients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminOauthClientsClientIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.oauth.clients>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminOauthClientsClientIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAdminOauthClientsClientIdMutationKey() {
  return ['admin', '/admin/oauth/clients/{client_id}', 'PUT'] as const
}

export function getPutAdminOauthClientsClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.oauth.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.oauth.clients>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.oauth.clients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminOauthClientsClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth.clients(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminOauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.oauth.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.oauth.clients>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.oauth.clients>['put']>[1]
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
    const mutationDefaults = getPutAdminOauthClientsClientIdMutationOptions<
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

export function getDeleteAdminOauthClientsClientIdMutationKey() {
  return ['admin', '/admin/oauth/clients/{client_id}', 'DELETE'] as const
}

export function getDeleteAdminOauthClientsClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.oauth.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.oauth.clients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.admin.oauth.clients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminOauthClientsClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth.clients(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminOauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.oauth.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.oauth.clients>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.oauth.clients>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.admin.oauth.clients>['delete']>[1]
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
    const mutationDefaults = getDeleteAdminOauthClientsClientIdMutationOptions<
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

export function getPostAdminOauthClientsClientIdRegenerateSecretMutationKey() {
  return ['admin', '/admin/oauth/clients/{client_id}/regenerate_secret', 'POST'] as const
}

export function getPostAdminOauthClientsClientIdRegenerateSecretMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.oauth.clients>['regenerate_secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.oauth.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.admin.oauth.clients>['regenerate_secret']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.admin.oauth.clients>['regenerate_secret']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.admin.oauth.clients>['regenerate_secret']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminOauthClientsClientIdRegenerateSecretMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.oauth
        .clients(params)
        .regenerate_secret.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminOauthClientsClientIdRegenerateSecret<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.oauth.clients>['regenerate_secret']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.oauth.clients>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.admin.oauth.clients>['regenerate_secret']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.admin.oauth.clients>['regenerate_secret']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.admin.oauth.clients>['regenerate_secret']['post']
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
    const mutationDefaults = getPostAdminOauthClientsClientIdRegenerateSecretMutationOptions<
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

export function getAdminCustomProvidersQueryKey(
  options?: Parameters<(typeof client.admin)['custom-providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/custom-providers', keyArgs] as const
}

export function getAdminCustomProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['custom-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['custom-providers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['custom-providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['custom-providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCustomProvidersQueryKey>
  >({
    queryKey: getAdminCustomProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['custom-providers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminCustomProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['custom-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['custom-providers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['custom-providers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminCustomProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['custom-providers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminCustomProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAdminCustomProvidersMutationKey() {
  return ['admin', '/admin/custom-providers', 'POST'] as const
}

export function getPostAdminCustomProvidersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['custom-providers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['custom-providers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['custom-providers']['post']>[0]
      options?: Parameters<(typeof client.admin)['custom-providers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminCustomProvidersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['custom-providers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminCustomProviders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['custom-providers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin)['custom-providers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.admin)['custom-providers']['post']>[0]
            options?: Parameters<(typeof client.admin)['custom-providers']['post']>[1]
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
    const mutationDefaults = getPostAdminCustomProvidersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAdminCustomProvidersIdentifierQueryKey(
  params: Parameters<(typeof client.admin)['custom-providers']>[0],
) {
  return ['admin', '/admin/custom-providers/{identifier}', params] as const
}

export function getAdminCustomProvidersIdentifierQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.admin)['custom-providers']>[0],
  options?: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminCustomProvidersIdentifierQueryKey>
  >({
    queryKey: getAdminCustomProvidersIdentifierQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['custom-providers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminCustomProvidersIdentifier<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.admin)['custom-providers']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminCustomProvidersIdentifierQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminCustomProvidersIdentifierQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutAdminCustomProvidersIdentifierMutationKey() {
  return ['admin', '/admin/custom-providers/{identifier}', 'PUT'] as const
}

export function getPutAdminCustomProvidersIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['custom-providers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminCustomProvidersIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['custom-providers'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAdminCustomProvidersIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['custom-providers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['put']>[1]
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
    const mutationDefaults = getPutAdminCustomProvidersIdentifierMutationOptions<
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

export function getDeleteAdminCustomProvidersIdentifierMutationKey() {
  return ['admin', '/admin/custom-providers/{identifier}', 'DELETE'] as const
}

export function getDeleteAdminCustomProvidersIdentifierMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.admin)['custom-providers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminCustomProvidersIdentifierMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['custom-providers'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminCustomProvidersIdentifier<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.admin)['custom-providers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.admin)['custom-providers']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.admin)['custom-providers']>['delete']>[1]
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
    const mutationDefaults = getDeleteAdminCustomProvidersIdentifierMutationOptions<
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

export function getPostOauthClientsRegisterMutationKey() {
  return ['oauth', '/oauth/clients/register', 'POST'] as const
}

export function getPostOauthClientsRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.clients.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.oauth.clients.register.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.clients.register.post>[0]
      options?: Parameters<typeof client.oauth.clients.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthClientsRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.clients.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthClientsRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.clients.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.clients.register.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.clients.register.post>[0]
            options?: Parameters<typeof client.oauth.clients.register.post>[1]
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
    const mutationDefaults = getPostOauthClientsRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOauthTokenMutationKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function getPostOauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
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
    const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOauthAuthorizeQueryKey(
  options: Parameters<typeof client.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function getOauthAuthorizeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: Parameters<typeof client.oauth.authorize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthAuthorizeQueryKey>
  >({
    queryKey: getOauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOauthAuthorizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOauthAuthorizationsAuthorizationIdQueryKey(
  params: Parameters<typeof client.oauth.authorizations>[0],
) {
  return ['oauth', '/oauth/authorizations/{authorization_id}', params] as const
}

export function getOauthAuthorizationsAuthorizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.oauth.authorizations>[0],
  options?: Parameters<ReturnType<typeof client.oauth.authorizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOauthAuthorizationsAuthorizationIdQueryKey>
  >({
    queryKey: getOauthAuthorizationsAuthorizationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth
        .authorizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOauthAuthorizationsAuthorizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.oauth.authorizations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOauthAuthorizationsAuthorizationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.oauth.authorizations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOauthAuthorizationsAuthorizationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOauthAuthorizationsAuthorizationIdConsentMutationKey() {
  return ['oauth', '/oauth/authorizations/{authorization_id}/consent', 'POST'] as const
}

export function getPostOauthAuthorizationsAuthorizationIdConsentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['consent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['consent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.oauth.authorizations>['consent']['post']>[0]
      options?: Parameters<ReturnType<typeof client.oauth.authorizations>['consent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthAuthorizationsAuthorizationIdConsentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.authorizations(params).consent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOauthAuthorizationsAuthorizationIdConsent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['consent']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.oauth.authorizations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.oauth.authorizations>['consent']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.oauth.authorizations>['consent']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.oauth.authorizations>['consent']['post']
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
    const mutationDefaults = getPostOauthAuthorizationsAuthorizationIdConsentMutationOptions<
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

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSettingsQueryKey() {
  return ['settings', '/settings'] as const
}

export function getSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsQueryKey>
  >({
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
