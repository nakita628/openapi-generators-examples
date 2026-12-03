import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getStoreKey() {
  return ['store'] as const
}

export function getPostAuthCustomerEmailpassVerificationConfirmMutationKey() {
  return ['auth', '/auth/customer/emailpass/verification/confirm', 'POST'] as const
}

export function getPostAuthCustomerEmailpassVerificationConfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.customer.emailpass.verification.confirm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.customer.emailpass.verification.confirm.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[0]
      options?: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthCustomerEmailpassVerificationConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.customer.emailpass.verification.confirm.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthCustomerEmailpassVerificationConfirm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.customer.emailpass.verification.confirm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.customer.emailpass.verification.confirm.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[0]
          options?: Parameters<typeof client.auth.customer.emailpass.verification.confirm.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthCustomerEmailpassVerificationConfirmMutationOptions<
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

export function getAuthCustomerProvidersQueryKey() {
  return ['auth', '/auth/customer/providers'] as const
}

export function getAuthCustomerProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.customer.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.customer.providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthCustomerProvidersQueryKey>
  >({
    queryKey: getAuthCustomerProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.customer.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthCustomerProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.customer.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthCustomerProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.customer.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthCustomerProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthCustomerProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.customer.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.customer.providers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthCustomerProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.customer.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthCustomerProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthCustomerAuthProviderMutationKey() {
  return ['auth', '/auth/customer/{auth_provider}', 'POST'] as const
}

export function getPostAuthCustomerAuthProviderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.customer>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.customer>['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.customer>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthCustomerAuthProviderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.customer(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthCustomerAuthProvider<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.customer>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.customer>['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.customer>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthCustomerAuthProviderMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthCustomerAuthProviderCallbackMutationKey() {
  return ['auth', '/auth/customer/{auth_provider}/callback', 'POST'] as const
}

export function getPostAuthCustomerAuthProviderCallbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['callback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.customer>['callback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthCustomerAuthProviderCallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.customer(params).callback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthCustomerAuthProviderCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['callback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.customer>['callback']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.customer>['callback']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthCustomerAuthProviderCallbackMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthCustomerAuthProviderRegisterMutationKey() {
  return ['auth', '/auth/customer/{auth_provider}/register', 'POST'] as const
}

export function getPostAuthCustomerAuthProviderRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.customer>['register']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthCustomerAuthProviderRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.customer(params).register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthCustomerAuthProviderRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.customer>['register']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.customer>['register']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthCustomerAuthProviderRegisterMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthCustomerAuthProviderResetPasswordMutationKey() {
  return ['auth', '/auth/customer/{auth_provider}/reset-password', 'POST'] as const
}

export function getPostAuthCustomerAuthProviderResetPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.customer>['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.customer>['reset-password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.customer>['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthCustomerAuthProviderResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth
        .customer(params)
        ['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthCustomerAuthProviderResetPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['reset-password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.customer>['reset-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.customer>['reset-password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.customer>['reset-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthCustomerAuthProviderResetPasswordMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthCustomerAuthProviderUpdateMutationKey() {
  return ['auth', '/auth/customer/{auth_provider}/update', 'POST'] as const
}

export function getPostAuthCustomerAuthProviderUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.customer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.customer>['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthCustomerAuthProviderUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.customer(params).update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthCustomerAuthProviderUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.customer>['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.customer>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.customer>['update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.customer>['update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthCustomerAuthProviderUpdateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthMfaChallengesIdVerifyMutationKey() {
  return ['auth', '/auth/mfa/challenges/{id}/verify', 'POST'] as const
}

export function getPostAuthMfaChallengesIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.mfa.challenges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaChallengesIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.challenges(params).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthMfaChallengesIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.mfa.challenges>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.mfa.challenges>['verify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthMfaChallengesIdVerifyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthMfaFactorsQueryKey() {
  return ['auth', '/auth/mfa/factors'] as const
}

export function getAuthMfaFactorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>['error'], null>,
>(options?: Parameters<typeof client.auth.mfa.factors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthMfaFactorsQueryKey>
  >({
    queryKey: getAuthMfaFactorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.auth.mfa.factors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthMfaFactors<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthMfaFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.mfa.factors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthMfaFactorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthMfaFactors<
  TData = Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthMfaFactorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.auth.mfa.factors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthMfaFactorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthMfaFactorsMutationKey() {
  return ['auth', '/auth/mfa/factors', 'POST'] as const
}

export function getPostAuthMfaFactorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.mfa.factors.post>[0]
      options?: Parameters<typeof client.auth.mfa.factors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaFactorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.factors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthMfaFactors<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.mfa.factors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.mfa.factors.post>[0]
          options?: Parameters<typeof client.auth.mfa.factors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthMfaFactorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthMfaFactorsIdMutationKey() {
  return ['auth', '/auth/mfa/factors/{id}', 'DELETE'] as const
}

export function getDeleteAuthMfaFactorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.mfa.factors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthMfaFactorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.factors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthMfaFactorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.mfa.factors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthMfaFactorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthMfaFactorsIdVerifyMutationKey() {
  return ['auth', '/auth/mfa/factors/{id}/verify', 'POST'] as const
}

export function getPostAuthMfaFactorsIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.auth.mfa.factors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaFactorsIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa.factors(params).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthMfaFactorsIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.auth.mfa.factors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[0]
          options?: Parameters<ReturnType<typeof client.auth.mfa.factors>['verify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthMfaFactorsIdVerifyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthMfaRecoveryCodesMutationKey() {
  return ['auth', '/auth/mfa/recovery-codes', 'POST'] as const
}

export function getPostAuthMfaRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[0]
      options?: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthMfaRecoveryCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.mfa['recovery-codes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthMfaRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.auth.mfa)['recovery-codes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[0]
          options?: Parameters<(typeof client.auth.mfa)['recovery-codes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthMfaRecoveryCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthSessionMutationKey() {
  return ['auth', '/auth/session', 'POST'] as const
}

export function getPostAuthSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.session.post>[0]
      options?: Parameters<typeof client.auth.session.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthSession<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.session.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.session.post>[0]
          options?: Parameters<typeof client.auth.session.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAuthSessionMutationKey() {
  return ['auth', '/auth/session', 'DELETE'] as const
}

export function getDeleteAuthSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.session.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.session.delete>[0]
      options?: Parameters<typeof client.auth.session.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthSession<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.session.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.session.delete>[0]
          options?: Parameters<typeof client.auth.session.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthTokenRefreshMutationKey() {
  return ['auth', '/auth/token/refresh', 'POST'] as const
}

export function getPostAuthTokenRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.token.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.auth.token.refresh.post>[0]
      options?: Parameters<typeof client.auth.token.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthTokenRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.token.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthTokenRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.token.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.token.refresh.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.auth.token.refresh.post>[0]
          options?: Parameters<typeof client.auth.token.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthTokenRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthVerificationConfirmMutationKey() {
  return ['auth', '/auth/verification/confirm', 'POST'] as const
}

export function getPostAuthVerificationConfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.verification.confirm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.verification.confirm.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.auth.verification.confirm.post>[0]
      options?: Parameters<typeof client.auth.verification.confirm.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthVerificationConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.verification.confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthVerificationConfirm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.verification.confirm.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.verification.confirm.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.verification.confirm.post>[0]
          options?: Parameters<typeof client.auth.verification.confirm.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthVerificationConfirmMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAuthVerificationRequestMutationKey() {
  return ['auth', '/auth/verification/request', 'POST'] as const
}

export function getPostAuthVerificationRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.verification.request.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.auth.verification.request.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.auth.verification.request.post>[0]
      options?: Parameters<typeof client.auth.verification.request.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthVerificationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.verification.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthVerificationRequest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.auth.verification.request.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.auth.verification.request.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.auth.verification.request.post>[0]
          options?: Parameters<typeof client.auth.verification.request.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthVerificationRequestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsMutationKey() {
  return ['store', '/store/carts', 'POST'] as const
}

export function getPostStoreCartsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.store.carts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.store.carts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.store.carts.post>[0]
      options: Parameters<typeof client.store.carts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCarts<
  TError = Exclude<Awaited<ReturnType<typeof client.store.carts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.store.carts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.store.carts.post>[0]
          options: Parameters<typeof client.store.carts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoreCartsIdQueryKey(
  params: Parameters<typeof client.store.carts>[0],
  options: Parameters<ReturnType<typeof client.store.carts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/carts/{id}', params, keyArgs] as const
}

export function getStoreCartsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options: Parameters<ReturnType<typeof client.store.carts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreCartsIdQueryKey>
  >({
    queryKey: getStoreCartsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store
        .carts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoreCartsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCartsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.carts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreCartsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreCartsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.carts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCartsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.carts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreCartsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStoreCartsIdMutationKey() {
  return ['store', '/store/carts/{id}', 'POST'] as const
}

export function getPostStoreCartsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.carts>['post']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.carts>['post']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsIdCompleteMutationKey() {
  return ['store', '/store/carts/{id}/complete', 'POST'] as const
}

export function getPostStoreCartsIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params).complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsIdComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['complete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['complete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdCompleteMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsIdCustomerMutationKey() {
  return ['store', '/store/carts/{id}/customer', 'POST'] as const
}

export function getPostStoreCartsIdCustomerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['customer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['customer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params).customer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsIdCustomer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['customer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['customer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['customer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdCustomerMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsIdGiftCardsMutationKey() {
  return ['store', '/store/carts/{id}/gift-cards', 'POST'] as const
}

export function getPostStoreCartsIdGiftCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdGiftCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params)['gift-cards'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsIdGiftCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdGiftCardsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStoreCartsIdGiftCardsMutationKey() {
  return ['store', '/store/carts/{id}/gift-cards', 'DELETE'] as const
}

export function getDeleteStoreCartsIdGiftCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStoreCartsIdGiftCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params)['gift-cards'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStoreCartsIdGiftCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['gift-cards']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['gift-cards']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStoreCartsIdGiftCardsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsIdLineItemsMutationKey() {
  return ['store', '/store/carts/{id}/line-items', 'POST'] as const
}

export function getPostStoreCartsIdLineItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['line-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['line-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdLineItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params)['line-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['line-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['line-items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['line-items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdLineItemsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsIdLineItemsLineIdMutationKey() {
  return ['store', '/store/carts/{id}/line-items/{line_id}', 'POST'] as const
}

export function getPostStoreCartsIdLineItemsLineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  params2: Parameters<ReturnType<typeof client.store.carts>['line-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdLineItemsLineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store
        .carts(params)
        ['line-items'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsIdLineItemsLineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  params2: Parameters<ReturnType<typeof client.store.carts>['line-items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.store.carts>['line-items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdLineItemsLineIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStoreCartsIdLineItemsLineIdMutationKey() {
  return ['store', '/store/carts/{id}/line-items/{line_id}', 'DELETE'] as const
}

export function getDeleteStoreCartsIdLineItemsLineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  params2: Parameters<ReturnType<typeof client.store.carts>['line-items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStoreCartsIdLineItemsLineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store
        .carts(params)
        ['line-items'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStoreCartsIdLineItemsLineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  params2: Parameters<ReturnType<typeof client.store.carts>['line-items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.store.carts>['line-items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStoreCartsIdLineItemsLineIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsIdPromotionsMutationKey() {
  return ['store', '/store/carts/{id}/promotions', 'POST'] as const
}

export function getPostStoreCartsIdPromotionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params).promotions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['promotions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdPromotionsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStoreCartsIdPromotionsMutationKey() {
  return ['store', '/store/carts/{id}/promotions', 'DELETE'] as const
}

export function getDeleteStoreCartsIdPromotionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStoreCartsIdPromotionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params).promotions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStoreCartsIdPromotions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['promotions']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['promotions']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStoreCartsIdPromotionsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsIdShippingMethodsMutationKey() {
  return ['store', '/store/carts/{id}/shipping-methods', 'POST'] as const
}

export function getPostStoreCartsIdShippingMethodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['shipping-methods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['shipping-methods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.carts>['shipping-methods']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['shipping-methods']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdShippingMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store
        .carts(params)
        ['shipping-methods'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsIdShippingMethods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['shipping-methods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['shipping-methods']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.carts>['shipping-methods']['post']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['shipping-methods']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdShippingMethodsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsIdStoreCreditsMutationKey() {
  return ['store', '/store/carts/{id}/store-credits', 'POST'] as const
}

export function getPostStoreCartsIdStoreCreditsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['store-credits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['store-credits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdStoreCreditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params)['store-credits'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsIdStoreCredits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['store-credits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['store-credits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['store-credits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdStoreCreditsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreCartsIdTaxesMutationKey() {
  return ['store', '/store/carts/{id}/taxes', 'POST'] as const
}

export function getPostStoreCartsIdTaxesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['taxes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.carts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.carts>['taxes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCartsIdTaxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.carts(params).taxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCartsIdTaxes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.carts>['taxes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.carts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.carts>['taxes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[0]
          options: Parameters<ReturnType<typeof client.store.carts>['taxes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCartsIdTaxesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoreCollectionsQueryKey(
  options: Parameters<typeof client.store.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/collections', keyArgs] as const
}

export function getStoreCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.store.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.collections.get>>['error'], null>,
>(options: Parameters<typeof client.store.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.store.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoreCollectionsQueryKey>
  >({
    queryKey: getStoreCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store.collections.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.store.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.collections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.store.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.collections.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreCollectionsIdQueryKey(
  params: Parameters<typeof client.store.collections>[0],
  options: Parameters<ReturnType<typeof client.store.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/collections/{id}', params, keyArgs] as const
}

export function getStoreCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.collections>[0],
  options: Parameters<ReturnType<typeof client.store.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreCollectionsIdQueryKey>
  >({
    queryKey: getStoreCollectionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store
        .collections(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoreCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.collections>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreCollectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.collections>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreCollectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreCurrenciesQueryKey(
  options: Parameters<typeof client.store.currencies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/currencies', keyArgs] as const
}

export function getStoreCurrenciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.currencies.get>>['error'], null>,
>(options: Parameters<typeof client.store.currencies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoreCurrenciesQueryKey>
  >({
    queryKey: getStoreCurrenciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store.currencies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.currencies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreCurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreCurrencies<
  TData = Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.currencies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.currencies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCurrenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.currencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreCurrenciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreCurrenciesCodeQueryKey(
  params: Parameters<typeof client.store.currencies>[0],
  options: Parameters<ReturnType<typeof client.store.currencies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/currencies/{code}', params, keyArgs] as const
}

export function getStoreCurrenciesCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.currencies>[0],
  options: Parameters<ReturnType<typeof client.store.currencies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreCurrenciesCodeQueryKey>
  >({
    queryKey: getStoreCurrenciesCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store
        .currencies(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoreCurrenciesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.currencies>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCurrenciesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.currencies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStoreCurrenciesCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoreCurrenciesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.currencies>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.currencies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCurrenciesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.currencies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStoreCurrenciesCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostStoreCustomersMutationKey() {
  return ['store', '/store/customers', 'POST'] as const
}

export function getPostStoreCustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.store.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.store.customers.post>[0]
      options: Parameters<typeof client.store.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCustomers<
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.store.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.store.customers.post>[0]
          options: Parameters<typeof client.store.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoreCustomersMeQueryKey(
  options: Parameters<typeof client.store.customers.me.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/customers/me', keyArgs] as const
}

export function getStoreCustomersMeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.store.customers.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.me.get>>['error'], null>,
>(options: Parameters<typeof client.store.customers.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.store.customers.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoreCustomersMeQueryKey>
  >({
    queryKey: getStoreCustomersMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store.customers.me.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreCustomersMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.store.customers.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.customers.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCustomersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.customers.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreCustomersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreCustomersMe<
  TData = Extract<
    Awaited<ReturnType<typeof client.store.customers.me.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.customers.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCustomersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.customers.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreCustomersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStoreCustomersMeMutationKey() {
  return ['store', '/store/customers/me', 'POST'] as const
}

export function getPostStoreCustomersMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.store.customers.me.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.store.customers.me.post>[0]
      options: Parameters<typeof client.store.customers.me.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCustomersMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.customers.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCustomersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.store.customers.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.store.customers.me.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.store.customers.me.post>[0]
          options: Parameters<typeof client.store.customers.me.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCustomersMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoreCustomersMeAddressesQueryKey(
  options: Parameters<typeof client.store.customers.me.addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/customers/me/addresses', keyArgs] as const
}

export function getStoreCustomersMeAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.store.customers.me.addresses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreCustomersMeAddressesQueryKey>
  >({
    queryKey: getStoreCustomersMeAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store.customers.me.addresses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreCustomersMeAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCustomersMeAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.customers.me.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreCustomersMeAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreCustomersMeAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.store.customers.me.addresses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCustomersMeAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.customers.me.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreCustomersMeAddressesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStoreCustomersMeAddressesMutationKey() {
  return ['store', '/store/customers/me/addresses', 'POST'] as const
}

export function getPostStoreCustomersMeAddressesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.store.customers.me.addresses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.store.customers.me.addresses.post>[0]
      options: Parameters<typeof client.store.customers.me.addresses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCustomersMeAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.customers.me.addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCustomersMeAddresses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.store.customers.me.addresses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.store.customers.me.addresses.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.store.customers.me.addresses.post>[0]
          options: Parameters<typeof client.store.customers.me.addresses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCustomersMeAddressesMutationOptions<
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

export function getStoreCustomersMeAddressesAddressIdQueryKey(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/customers/me/addresses/{address_id}', params, keyArgs] as const
}

export function getStoreCustomersMeAddressesAddressIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreCustomersMeAddressesAddressIdQueryKey>
  >({
    queryKey: getStoreCustomersMeAddressesAddressIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store.customers.me
        .addresses(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoreCustomersMeAddressesAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCustomersMeAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStoreCustomersMeAddressesAddressIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoreCustomersMeAddressesAddressId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreCustomersMeAddressesAddressIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStoreCustomersMeAddressesAddressIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostStoreCustomersMeAddressesAddressIdMutationKey() {
  return ['store', '/store/customers/me/addresses/{address_id}', 'POST'] as const
}

export function getPostStoreCustomersMeAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.customers.me.addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[0]
      options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreCustomersMeAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.customers.me.addresses(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreCustomersMeAddressesAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[0]
          options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreCustomersMeAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStoreCustomersMeAddressesAddressIdMutationKey() {
  return ['store', '/store/customers/me/addresses/{address_id}', 'DELETE'] as const
}

export function getDeleteStoreCustomersMeAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.customers.me.addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[0]
      options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStoreCustomersMeAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.customers.me
        .addresses(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStoreCustomersMeAddressesAddressId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.customers.me.addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.customers.me.addresses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[0]
          options: Parameters<ReturnType<typeof client.store.customers.me.addresses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStoreCustomersMeAddressesAddressIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoreGiftCardsIdOrCodeQueryKey(
  params: Parameters<(typeof client.store)['gift-cards']>[0],
  options: Parameters<ReturnType<(typeof client.store)['gift-cards']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/gift-cards/{idOrCode}', params, keyArgs] as const
}

export function getStoreGiftCardsIdOrCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['gift-cards']>[0],
  options: Parameters<ReturnType<(typeof client.store)['gift-cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreGiftCardsIdOrCodeQueryKey>
  >({
    queryKey: getStoreGiftCardsIdOrCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['gift-cards'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreGiftCardsIdOrCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['gift-cards']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreGiftCardsIdOrCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['gift-cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStoreGiftCardsIdOrCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoreGiftCardsIdOrCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['gift-cards']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['gift-cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreGiftCardsIdOrCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['gift-cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStoreGiftCardsIdOrCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStoreLocalesQueryKey(options: Parameters<typeof client.store.locales.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/locales', keyArgs] as const
}

export function getStoreLocalesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.locales.get>>['error'], null>,
>(options: Parameters<typeof client.store.locales.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoreLocalesQueryKey>
  >({
    queryKey: getStoreLocalesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store.locales.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreLocales<
  TData = Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.locales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreLocalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.locales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreLocalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreLocales<
  TData = Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.locales.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.locales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreLocalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.locales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreLocalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreOrdersQueryKey(options: Parameters<typeof client.store.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/orders', keyArgs] as const
}

export function getStoreOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.orders.get>>['error'], null>,
>(options: Parameters<typeof client.store.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoreOrdersQueryKey>
  >({
    queryKey: getStoreOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store.orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreOrders<
  TData = Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreOrders<
  TData = Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreOrdersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreOrdersIdQueryKey(
  params: Parameters<typeof client.store.orders>[0],
  options: Parameters<ReturnType<typeof client.store.orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/orders/{id}', params, keyArgs] as const
}

export function getStoreOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.orders>[0],
  options: Parameters<ReturnType<typeof client.store.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreOrdersIdQueryKey>
  >({
    queryKey: getStoreOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store
        .orders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoreOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.orders>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.orders>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStoreOrdersIdTransferAcceptMutationKey() {
  return ['store', '/store/orders/{id}/transfer/accept', 'POST'] as const
}

export function getPostStoreOrdersIdTransferAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreOrdersIdTransferAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.orders(params).transfer.accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreOrdersIdTransferAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.orders>['transfer']['accept']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.store.orders>['transfer']['accept']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreOrdersIdTransferAcceptMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreOrdersIdTransferCancelMutationKey() {
  return ['store', '/store/orders/{id}/transfer/cancel', 'POST'] as const
}

export function getPostStoreOrdersIdTransferCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreOrdersIdTransferCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.orders(params).transfer.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreOrdersIdTransferCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.store.orders>['transfer']['cancel']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.store.orders>['transfer']['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreOrdersIdTransferCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreOrdersIdTransferDeclineMutationKey() {
  return ['store', '/store/orders/{id}/transfer/decline', 'POST'] as const
}

export function getPostStoreOrdersIdTransferDeclineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreOrdersIdTransferDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.orders(params).transfer.decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreOrdersIdTransferDecline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.orders>['transfer']['decline']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.store.orders>['transfer']['decline']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreOrdersIdTransferDeclineMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreOrdersIdTransferRequestMutationKey() {
  return ['store', '/store/orders/{id}/transfer/request', 'POST'] as const
}

export function getPostStoreOrdersIdTransferRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.store.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.orders>['transfer']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.store.orders>['transfer']['request']['post']>[0]
      options: Parameters<ReturnType<typeof client.store.orders>['transfer']['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreOrdersIdTransferRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.orders(params).transfer.request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreOrdersIdTransferRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.store.orders>['transfer']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.store.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.store.orders>['transfer']['request']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.store.orders>['transfer']['request']['post']>[0]
          options: Parameters<
            ReturnType<typeof client.store.orders>['transfer']['request']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreOrdersIdTransferRequestMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStorePaymentCollectionsMutationKey() {
  return ['store', '/store/payment-collections', 'POST'] as const
}

export function getPostStorePaymentCollectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['payment-collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['payment-collections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.store)['payment-collections']['post']>[0]
      options: Parameters<(typeof client.store)['payment-collections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStorePaymentCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store['payment-collections'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStorePaymentCollections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['payment-collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['payment-collections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.store)['payment-collections']['post']>[0]
          options: Parameters<(typeof client.store)['payment-collections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStorePaymentCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStorePaymentCollectionsIdPaymentSessionsMutationKey() {
  return ['store', '/store/payment-collections/{id}/payment-sessions', 'POST'] as const
}

export function getPostStorePaymentCollectionsIdPaymentSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.store)['payment-collections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStorePaymentCollectionsIdPaymentSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store['payment-collections'](params)[
        'payment-sessions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStorePaymentCollectionsIdPaymentSessions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.store)['payment-collections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStorePaymentCollectionsIdPaymentSessionsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStorePaymentCollectionsIdPaymentSessionsSessionIdMutationKey() {
  return ['store', '/store/payment-collections/{id}/payment-sessions/{session_id}', 'POST'] as const
}

export function getPostStorePaymentCollectionsIdPaymentSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.store)['payment-collections']>[0],
  params2: Parameters<
    ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStorePaymentCollectionsIdPaymentSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store['payment-collections'](params)
        ['payment-sessions'](params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStorePaymentCollectionsIdPaymentSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.store)['payment-collections']>[0],
  params2: Parameters<
    ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
            >['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<(typeof client.store)['payment-collections']>['payment-sessions']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStorePaymentCollectionsIdPaymentSessionsSessionIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStorePaymentProvidersQueryKey(
  options: Parameters<(typeof client.store)['payment-providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/payment-providers', keyArgs] as const
}

export function getStorePaymentProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.store)['payment-providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStorePaymentProvidersQueryKey>
  >({
    queryKey: getStorePaymentProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['payment-providers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStorePaymentProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorePaymentProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['payment-providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStorePaymentProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStorePaymentProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['payment-providers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStorePaymentProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['payment-providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStorePaymentProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreProductCategoriesQueryKey(
  options: Parameters<(typeof client.store)['product-categories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-categories', keyArgs] as const
}

export function getStoreProductCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.store)['product-categories']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductCategoriesQueryKey>
  >({
    queryKey: getStoreProductCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['product-categories'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreProductCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreProductCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-categories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-categories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreProductCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreProductCategoriesIdQueryKey(
  params: Parameters<(typeof client.store)['product-categories']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-categories']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-categories/{id}', params, keyArgs] as const
}

export function getStoreProductCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-categories']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-categories']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductCategoriesIdQueryKey>
  >({
    queryKey: getStoreProductCategoriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['product-categories'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-categories']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['product-categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStoreProductCategoriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoreProductCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-categories']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['product-categories']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['product-categories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStoreProductCategoriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStoreProductOptionsQueryKey(
  options: Parameters<(typeof client.store)['product-options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-options', keyArgs] as const
}

export function getStoreProductOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-options']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.store)['product-options']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductOptionsQueryKey>
  >({
    queryKey: getStoreProductOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['product-options'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-options']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreProductOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreProductOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-options']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreProductOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreProductOptionsIdQueryKey(
  params: Parameters<(typeof client.store)['product-options']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-options']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-options/{id}', params, keyArgs] as const
}

export function getStoreProductOptionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-options']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-options']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductOptionsIdQueryKey>
  >({
    queryKey: getStoreProductOptionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['product-options'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductOptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-options']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductOptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['product-options']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStoreProductOptionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoreProductOptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-options']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['product-options']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductOptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['product-options']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStoreProductOptionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStoreProductTagsQueryKey(
  options: Parameters<(typeof client.store)['product-tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-tags', keyArgs] as const
}

export function getStoreProductTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.store)['product-tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductTagsQueryKey>
  >({
    queryKey: getStoreProductTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['product-tags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreProductTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreProductTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreProductTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreProductTagsIdQueryKey(
  params: Parameters<(typeof client.store)['product-tags']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-tags/{id}', params, keyArgs] as const
}

export function getStoreProductTagsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-tags']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductTagsIdQueryKey>
  >({
    queryKey: getStoreProductTagsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['product-tags'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-tags']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['product-tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreProductTagsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreProductTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-tags']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['product-tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['product-tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreProductTagsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreProductTypesQueryKey(
  options: Parameters<(typeof client.store)['product-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-types', keyArgs] as const
}

export function getStoreProductTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-types']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.store)['product-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductTypesQueryKey>
  >({
    queryKey: getStoreProductTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['product-types'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-types']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreProductTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreProductTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-types']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreProductTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreProductTypesIdQueryKey(
  params: Parameters<(typeof client.store)['product-types']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-types']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-types/{id}', params, keyArgs] as const
}

export function getStoreProductTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-types']>[0],
  options: Parameters<ReturnType<(typeof client.store)['product-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductTypesIdQueryKey>
  >({
    queryKey: getStoreProductTypesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['product-types'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-types']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['product-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStoreProductTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoreProductTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['product-types']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['product-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['product-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStoreProductTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStoreProductVariantsQueryKey(
  options: Parameters<(typeof client.store)['product-variants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/product-variants', keyArgs] as const
}

export function getStoreProductVariantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.store)['product-variants']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductVariantsQueryKey>
  >({
    queryKey: getStoreProductVariantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['product-variants'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductVariants<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductVariantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-variants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreProductVariantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreProductVariants<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['product-variants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductVariantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['product-variants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreProductVariantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreProductsQueryKey(options: Parameters<typeof client.store.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/products', keyArgs] as const
}

export function getStoreProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.products.get>>['error'], null>,
>(options: Parameters<typeof client.store.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductsQueryKey>
  >({
    queryKey: getStoreProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store.products.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProducts<
  TData = Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.products.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreProducts<
  TData = Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.products.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreProductsIdQueryKey(
  params: Parameters<typeof client.store.products>[0],
  options: Parameters<ReturnType<typeof client.store.products>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/products/{id}', params, keyArgs] as const
}

export function getStoreProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.products>[0],
  options: Parameters<ReturnType<typeof client.store.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreProductsIdQueryKey>
  >({
    queryKey: getStoreProductsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store
        .products(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoreProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.products>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.products>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreRegionsQueryKey(options: Parameters<typeof client.store.regions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/regions', keyArgs] as const
}

export function getStoreRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.regions.get>>['error'], null>,
>(options: Parameters<typeof client.store.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoreRegionsQueryKey>
  >({
    queryKey: getStoreRegionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store.regions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreRegions<
  TData = Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.regions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreRegions<
  TData = Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.store.regions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.store.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoreRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.store.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreRegionsIdQueryKey(
  params: Parameters<typeof client.store.regions>[0],
  options: Parameters<ReturnType<typeof client.store.regions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/regions/{id}', params, keyArgs] as const
}

export function getStoreRegionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.regions>[0],
  options: Parameters<ReturnType<typeof client.store.regions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreRegionsIdQueryKey>
  >({
    queryKey: getStoreRegionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store
        .regions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoreRegionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.regions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreRegionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreRegionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreRegionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.store.regions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.store.regions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreRegionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.store.regions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreRegionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreReturnReasonsQueryKey(
  options: Parameters<(typeof client.store)['return-reasons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/return-reasons', keyArgs] as const
}

export function getStoreReturnReasonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.store)['return-reasons']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreReturnReasonsQueryKey>
  >({
    queryKey: getStoreReturnReasonsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['return-reasons'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreReturnReasons<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreReturnReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['return-reasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreReturnReasonsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreReturnReasons<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['return-reasons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreReturnReasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['return-reasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreReturnReasonsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStoreReturnReasonsIdQueryKey(
  params: Parameters<(typeof client.store)['return-reasons']>[0],
  options: Parameters<ReturnType<(typeof client.store)['return-reasons']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/return-reasons/{id}', params, keyArgs] as const
}

export function getStoreReturnReasonsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['return-reasons']>[0],
  options: Parameters<ReturnType<(typeof client.store)['return-reasons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreReturnReasonsIdQueryKey>
  >({
    queryKey: getStoreReturnReasonsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['return-reasons'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreReturnReasonsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['return-reasons']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreReturnReasonsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['return-reasons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStoreReturnReasonsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoreReturnReasonsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['return-reasons']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['return-reasons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreReturnReasonsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['return-reasons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStoreReturnReasonsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostStoreReturnsMutationKey() {
  return ['store', '/store/returns', 'POST'] as const
}

export function getPostStoreReturnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.store.returns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.store.returns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.store.returns.post>[0]
      options: Parameters<typeof client.store.returns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreReturnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.returns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.store.returns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.store.returns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.store.returns.post>[0]
          options: Parameters<typeof client.store.returns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreReturnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStoreSearchMutationKey() {
  return ['store', '/store/search', 'POST'] as const
}

export function getPostStoreSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.store.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.store.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.store.search.post>[0]
      options: Parameters<typeof client.store.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.store.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.store.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.store.search.post>[0]
          options: Parameters<typeof client.store.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoreShippingOptionsQueryKey(
  options: Parameters<(typeof client.store)['shipping-options']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/shipping-options', keyArgs] as const
}

export function getStoreShippingOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.store)['shipping-options']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreShippingOptionsQueryKey>
  >({
    queryKey: getStoreShippingOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['shipping-options'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreShippingOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreShippingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['shipping-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreShippingOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreShippingOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['shipping-options']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreShippingOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['shipping-options']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreShippingOptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStoreShippingOptionsIdCalculateMutationKey() {
  return ['store', '/store/shipping-options/{id}/calculate', 'POST'] as const
}

export function getPostStoreShippingOptionsIdCalculateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.store)['shipping-options']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreShippingOptionsIdCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store['shipping-options'](params).calculate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreShippingOptionsIdCalculate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.store)['shipping-options']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.store)['shipping-options']>['calculate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreShippingOptionsIdCalculateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoreStoreCreditAccountsQueryKey(
  options: Parameters<(typeof client.store)['store-credit-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/store-credit-accounts', keyArgs] as const
}

export function getStoreStoreCreditAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.store)['store-credit-accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreStoreCreditAccountsQueryKey>
  >({
    queryKey: getStoreStoreCreditAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['store-credit-accounts'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreStoreCreditAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreStoreCreditAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['store-credit-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStoreStoreCreditAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoreStoreCreditAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreStoreCreditAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.store)['store-credit-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStoreStoreCreditAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStoreStoreCreditAccountsClaimMutationKey() {
  return ['store', '/store/store-credit-accounts/claim', 'POST'] as const
}

export function getPostStoreStoreCreditAccountsClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['claim']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[0]
      options: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoreStoreCreditAccountsClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.store['store-credit-accounts'].claim.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoreStoreCreditAccountsClaim<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.store)['store-credit-accounts']['claim']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[0]
          options: Parameters<(typeof client.store)['store-credit-accounts']['claim']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoreStoreCreditAccountsClaimMutationOptions<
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

export function getStoreStoreCreditAccountsIdQueryKey(
  params: Parameters<(typeof client.store)['store-credit-accounts']>[0],
  options: Parameters<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['store', '/store/store-credit-accounts/{id}', params, keyArgs] as const
}

export function getStoreStoreCreditAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['store-credit-accounts']>[0],
  options: Parameters<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoreStoreCreditAccountsIdQueryKey>
  >({
    queryKey: getStoreStoreCreditAccountsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.store['store-credit-accounts'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStoreStoreCreditAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['store-credit-accounts']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreStoreCreditAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStoreStoreCreditAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoreStoreCreditAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.store)['store-credit-accounts']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoreStoreCreditAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.store)['store-credit-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStoreStoreCreditAccountsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
