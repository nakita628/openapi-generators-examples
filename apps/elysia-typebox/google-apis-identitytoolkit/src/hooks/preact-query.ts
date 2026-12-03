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

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2AccountsMfaEnrollmentFinalizeMutationKey() {
  return ['v2', '/v2/accounts/mfaEnrollment:finalize', 'POST'] as const
}

export function getPostV2AccountsMfaEnrollmentFinalizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:finalize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:finalize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.accounts)['mfaEnrollment:finalize']['post']>[0]
      options?: Parameters<(typeof client.v2.accounts)['mfaEnrollment:finalize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsMfaEnrollmentFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts['mfaEnrollment:finalize'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsMfaEnrollmentFinalize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:finalize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:finalize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.accounts)['mfaEnrollment:finalize']['post']>[0]
          options?: Parameters<(typeof client.v2.accounts)['mfaEnrollment:finalize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsMfaEnrollmentFinalizeMutationOptions<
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

export function getPostV2AccountsMfaEnrollmentStartMutationKey() {
  return ['v2', '/v2/accounts/mfaEnrollment:start', 'POST'] as const
}

export function getPostV2AccountsMfaEnrollmentStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.accounts)['mfaEnrollment:start']['post']>[0]
      options?: Parameters<(typeof client.v2.accounts)['mfaEnrollment:start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsMfaEnrollmentStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts['mfaEnrollment:start'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsMfaEnrollmentStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.accounts)['mfaEnrollment:start']['post']>[0]
          options?: Parameters<(typeof client.v2.accounts)['mfaEnrollment:start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsMfaEnrollmentStartMutationOptions<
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

export function getPostV2AccountsMfaEnrollmentWithdrawMutationKey() {
  return ['v2', '/v2/accounts/mfaEnrollment:withdraw', 'POST'] as const
}

export function getPostV2AccountsMfaEnrollmentWithdrawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:withdraw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.accounts)['mfaEnrollment:withdraw']['post']>[0]
      options?: Parameters<(typeof client.v2.accounts)['mfaEnrollment:withdraw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsMfaEnrollmentWithdrawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts['mfaEnrollment:withdraw'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsMfaEnrollmentWithdraw<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:withdraw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.accounts)['mfaEnrollment:withdraw']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.accounts)['mfaEnrollment:withdraw']['post']>[0]
          options?: Parameters<(typeof client.v2.accounts)['mfaEnrollment:withdraw']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsMfaEnrollmentWithdrawMutationOptions<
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

export function getPostV2AccountsMfaSignInFinalizeMutationKey() {
  return ['v2', '/v2/accounts/mfaSignIn:finalize', 'POST'] as const
}

export function getPostV2AccountsMfaSignInFinalizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaSignIn:finalize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.accounts)['mfaSignIn:finalize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.accounts)['mfaSignIn:finalize']['post']>[0]
      options?: Parameters<(typeof client.v2.accounts)['mfaSignIn:finalize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsMfaSignInFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts['mfaSignIn:finalize'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsMfaSignInFinalize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaSignIn:finalize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.accounts)['mfaSignIn:finalize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.accounts)['mfaSignIn:finalize']['post']>[0]
          options?: Parameters<(typeof client.v2.accounts)['mfaSignIn:finalize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsMfaSignInFinalizeMutationOptions<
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

export function getPostV2AccountsMfaSignInStartMutationKey() {
  return ['v2', '/v2/accounts/mfaSignIn:start', 'POST'] as const
}

export function getPostV2AccountsMfaSignInStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaSignIn:start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.accounts)['mfaSignIn:start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.accounts)['mfaSignIn:start']['post']>[0]
      options?: Parameters<(typeof client.v2.accounts)['mfaSignIn:start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsMfaSignInStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts['mfaSignIn:start'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsMfaSignInStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['mfaSignIn:start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.accounts)['mfaSignIn:start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.accounts)['mfaSignIn:start']['post']>[0]
          options?: Parameters<(typeof client.v2.accounts)['mfaSignIn:start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsMfaSignInStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2AccountsPasskeyEnrollmentFinalizeMutationKey() {
  return ['v2', '/v2/accounts/passkeyEnrollment:finalize', 'POST'] as const
}

export function getPostV2AccountsPasskeyEnrollmentFinalizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['passkeyEnrollment:finalize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.accounts)['passkeyEnrollment:finalize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.accounts)['passkeyEnrollment:finalize']['post']>[0]
      options?: Parameters<(typeof client.v2.accounts)['passkeyEnrollment:finalize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsPasskeyEnrollmentFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts['passkeyEnrollment:finalize'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsPasskeyEnrollmentFinalize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['passkeyEnrollment:finalize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.accounts)['passkeyEnrollment:finalize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.accounts)['passkeyEnrollment:finalize']['post']>[0]
          options?: Parameters<(typeof client.v2.accounts)['passkeyEnrollment:finalize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsPasskeyEnrollmentFinalizeMutationOptions<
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

export function getPostV2AccountsPasskeyEnrollmentStartMutationKey() {
  return ['v2', '/v2/accounts/passkeyEnrollment:start', 'POST'] as const
}

export function getPostV2AccountsPasskeyEnrollmentStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['passkeyEnrollment:start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.accounts)['passkeyEnrollment:start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.accounts)['passkeyEnrollment:start']['post']>[0]
      options?: Parameters<(typeof client.v2.accounts)['passkeyEnrollment:start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsPasskeyEnrollmentStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts['passkeyEnrollment:start'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsPasskeyEnrollmentStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['passkeyEnrollment:start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.accounts)['passkeyEnrollment:start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.accounts)['passkeyEnrollment:start']['post']>[0]
          options?: Parameters<(typeof client.v2.accounts)['passkeyEnrollment:start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsPasskeyEnrollmentStartMutationOptions<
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

export function getPostV2AccountsPasskeySignInFinalizeMutationKey() {
  return ['v2', '/v2/accounts/passkeySignIn:finalize', 'POST'] as const
}

export function getPostV2AccountsPasskeySignInFinalizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['passkeySignIn:finalize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.accounts)['passkeySignIn:finalize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.accounts)['passkeySignIn:finalize']['post']>[0]
      options?: Parameters<(typeof client.v2.accounts)['passkeySignIn:finalize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsPasskeySignInFinalizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts['passkeySignIn:finalize'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsPasskeySignInFinalize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['passkeySignIn:finalize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.accounts)['passkeySignIn:finalize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.accounts)['passkeySignIn:finalize']['post']>[0]
          options?: Parameters<(typeof client.v2.accounts)['passkeySignIn:finalize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsPasskeySignInFinalizeMutationOptions<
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

export function getPostV2AccountsPasskeySignInStartMutationKey() {
  return ['v2', '/v2/accounts/passkeySignIn:start', 'POST'] as const
}

export function getPostV2AccountsPasskeySignInStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['passkeySignIn:start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.accounts)['passkeySignIn:start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.accounts)['passkeySignIn:start']['post']>[0]
      options?: Parameters<(typeof client.v2.accounts)['passkeySignIn:start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsPasskeySignInStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.accounts['passkeySignIn:start'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsPasskeySignInStart<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.accounts)['passkeySignIn:start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.accounts)['passkeySignIn:start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.accounts)['passkeySignIn:start']['post']>[0]
          options?: Parameters<(typeof client.v2.accounts)['passkeySignIn:start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsPasskeySignInStartMutationOptions<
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

export function getPostV2AccountsRevokeTokenMutationKey() {
  return ['v2', '/v2/accounts:revokeToken', 'POST'] as const
}

export function getPostV2AccountsRevokeTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['accounts:revokeToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['accounts:revokeToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['accounts:revokeToken']['post']>[0]
      options?: Parameters<(typeof client.v2)['accounts:revokeToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AccountsRevokeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['accounts:revokeToken'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AccountsRevokeToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['accounts:revokeToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['accounts:revokeToken']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['accounts:revokeToken']['post']>[0]
          options?: Parameters<(typeof client.v2)['accounts:revokeToken']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AccountsRevokeTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DefaultSupportedIdpsQueryKey(
  options?: Parameters<typeof client.v2.defaultSupportedIdps.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/defaultSupportedIdps', keyArgs] as const
}

export function getV2DefaultSupportedIdpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.defaultSupportedIdps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.defaultSupportedIdps.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.defaultSupportedIdps.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.defaultSupportedIdps.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DefaultSupportedIdpsQueryKey>
  >({
    queryKey: getV2DefaultSupportedIdpsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.defaultSupportedIdps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DefaultSupportedIdps<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.defaultSupportedIdps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.defaultSupportedIdps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.defaultSupportedIdps.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DefaultSupportedIdpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.defaultSupportedIdps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DefaultSupportedIdpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2DefaultSupportedIdps<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.defaultSupportedIdps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.defaultSupportedIdps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.defaultSupportedIdps.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DefaultSupportedIdpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.defaultSupportedIdps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DefaultSupportedIdpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2RecaptchaConfigQueryKey(
  options?: Parameters<typeof client.v2.recaptchaConfig.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/recaptchaConfig', keyArgs] as const
}

export function getV2RecaptchaConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.recaptchaConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.recaptchaConfig.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.recaptchaConfig.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.recaptchaConfig.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2RecaptchaConfigQueryKey>
  >({
    queryKey: getV2RecaptchaConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.recaptchaConfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2RecaptchaConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.recaptchaConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.recaptchaConfig.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.recaptchaConfig.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2RecaptchaConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.recaptchaConfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2RecaptchaConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2RecaptchaConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.recaptchaConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.recaptchaConfig.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.recaptchaConfig.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2RecaptchaConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.recaptchaConfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2RecaptchaConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2NameQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}', params] as const
}

export function getV2NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameQueryKey>
  >({
    queryKey: getV2NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'DELETE'] as const
}

export function getDeleteV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'PATCH'] as const
}

export function getPatchV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ParentDefaultSupportedIdpConfigsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/defaultSupportedIdpConfigs', params, keyArgs] as const
}

export function getV2ParentDefaultSupportedIdpConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentDefaultSupportedIdpConfigsQueryKey>
  >({
    queryKey: getV2ParentDefaultSupportedIdpConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .defaultSupportedIdpConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentDefaultSupportedIdpConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentDefaultSupportedIdpConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ParentDefaultSupportedIdpConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ParentDefaultSupportedIdpConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentDefaultSupportedIdpConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ParentDefaultSupportedIdpConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ParentDefaultSupportedIdpConfigsMutationKey() {
  return ['v2', '/v2/{parent}/defaultSupportedIdpConfigs', 'POST'] as const
}

export function getPostV2ParentDefaultSupportedIdpConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentDefaultSupportedIdpConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).defaultSupportedIdpConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentDefaultSupportedIdpConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2>['defaultSupportedIdpConfigs']['post']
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
  const mutationDefaults = getPostV2ParentDefaultSupportedIdpConfigsMutationOptions<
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

export function getV2ParentInboundSamlConfigsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/inboundSamlConfigs', params, keyArgs] as const
}

export function getV2ParentInboundSamlConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentInboundSamlConfigsQueryKey>
  >({
    queryKey: getV2ParentInboundSamlConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .inboundSamlConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentInboundSamlConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentInboundSamlConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ParentInboundSamlConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ParentInboundSamlConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentInboundSamlConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['inboundSamlConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ParentInboundSamlConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ParentInboundSamlConfigsMutationKey() {
  return ['v2', '/v2/{parent}/inboundSamlConfigs', 'POST'] as const
}

export function getPostV2ParentInboundSamlConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['inboundSamlConfigs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['inboundSamlConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentInboundSamlConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).inboundSamlConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentInboundSamlConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['inboundSamlConfigs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['inboundSamlConfigs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['inboundSamlConfigs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentInboundSamlConfigsMutationOptions<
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

export function getV2ParentOauthIdpConfigsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/oauthIdpConfigs', params, keyArgs] as const
}

export function getV2ParentOauthIdpConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentOauthIdpConfigsQueryKey>
  >({
    queryKey: getV2ParentOauthIdpConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .oauthIdpConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentOauthIdpConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentOauthIdpConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ParentOauthIdpConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ParentOauthIdpConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentOauthIdpConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['oauthIdpConfigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ParentOauthIdpConfigsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ParentOauthIdpConfigsMutationKey() {
  return ['v2', '/v2/{parent}/oauthIdpConfigs', 'POST'] as const
}

export function getPostV2ParentOauthIdpConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['oauthIdpConfigs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['oauthIdpConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentOauthIdpConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).oauthIdpConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentOauthIdpConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['oauthIdpConfigs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['oauthIdpConfigs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['oauthIdpConfigs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentOauthIdpConfigsMutationOptions<TError, TOnMutateResult>(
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

export function getV2ParentTenantsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['tenants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/tenants', params, keyArgs] as const
}

export function getV2ParentTenantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['tenants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentTenantsQueryKey>
  >({
    queryKey: getV2ParentTenantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .tenants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentTenants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentTenantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['tenants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentTenantsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentTenants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentTenantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['tenants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentTenantsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentTenantsMutationKey() {
  return ['v2', '/v2/{parent}/tenants', 'POST'] as const
}

export function getPostV2ParentTenantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['tenants']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['tenants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentTenantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).tenants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentTenants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['tenants']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['tenants']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['tenants']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentTenantsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ProjectIdentityPlatformInitializeAuthMutationKey() {
  return ['v2', '/v2/{project}/identityPlatform:initializeAuth', 'POST'] as const
}

export function getPostV2ProjectIdentityPlatformInitializeAuthMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2>['identityPlatform:initializeAuth']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['identityPlatform:initializeAuth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['identityPlatform:initializeAuth']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2>['identityPlatform:initializeAuth']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ProjectIdentityPlatformInitializeAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v2(params)
        ['identityPlatform:initializeAuth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ProjectIdentityPlatformInitializeAuth<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2>['identityPlatform:initializeAuth']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2>['identityPlatform:initializeAuth']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2>['identityPlatform:initializeAuth']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2>['identityPlatform:initializeAuth']['post']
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
  const mutationDefaults = getPostV2ProjectIdentityPlatformInitializeAuthMutationOptions<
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
