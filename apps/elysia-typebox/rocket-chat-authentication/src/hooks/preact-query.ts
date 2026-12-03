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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiV1LoginMutationKey() {
  return ['api', '/api/v1/login', 'POST'] as const
}

export function getPostApiV1LoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.login.post>[0]
      options?: Parameters<typeof client.api.v1.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Login<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.login.post>[0]
          options?: Parameters<typeof client.api.v1.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LogoutMutationKey() {
  return ['api', '/api/v1/logout', 'POST'] as const
}

export function getPostApiV1LogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.logout.post>[0]
      options: Parameters<typeof client.api.v1.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Logout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.logout.post>[0]
          options: Parameters<typeof client.api.v1.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LoginCodeRedeemMutationKey() {
  return ['api', '/api/v1/loginCode.redeem', 'POST'] as const
}

export function getPostApiV1LoginCodeRedeemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['loginCode.redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['loginCode.redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LoginCodeRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['loginCode.redeem'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LoginCodeRedeem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['loginCode.redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['loginCode.redeem']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[0]
          options?: Parameters<(typeof client.api.v1)['loginCode.redeem']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LoginCodeRedeemMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1MeQueryKey() {
  return ['api', '/api/v1/me'] as const
}

export function getApiV1MeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MeQueryKey>
  >({
    queryKey: getApiV1MeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.me.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Me<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Me<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1Users2faEnableEmailMutationKey() {
  return ['api', '/api/v1/users.2fa.enableEmail', 'POST'] as const
}

export function getPostApiV1Users2faEnableEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.2fa.enableEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.2fa.enableEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1Users2faEnableEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.2fa.enableEmail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Users2faEnableEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.2fa.enableEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['users.2fa.enableEmail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[0]
          options: Parameters<(typeof client.api.v1)['users.2fa.enableEmail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1Users2faEnableEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1Users2faSendEmailCodeMutationKey() {
  return ['api', '/api/v1/users.2fa.sendEmailCode', 'POST'] as const
}

export function getPostApiV1Users2faSendEmailCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1Users2faSendEmailCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.2fa.sendEmailCode'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Users2faSendEmailCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[0]
          options?: Parameters<(typeof client.api.v1)['users.2fa.sendEmailCode']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1Users2faSendEmailCodeMutationOptions<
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

export function getPostApiV1Users2faDisableEmailMutationKey() {
  return ['api', '/api/v1/users.2fa.disableEmail', 'POST'] as const
}

export function getPostApiV1Users2faDisableEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.2fa.disableEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.2fa.disableEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1Users2faDisableEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.2fa.disableEmail'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Users2faDisableEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.2fa.disableEmail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['users.2fa.disableEmail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[0]
          options: Parameters<(typeof client.api.v1)['users.2fa.disableEmail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1Users2faDisableEmailMutationOptions<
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

export function getPostApiV1UsersEnableTotpMutationKey() {
  return ['api', '/api/v1/users.enableTotp', 'POST'] as const
}

export function getPostApiV1UsersEnableTotpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.enableTotp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.enableTotp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersEnableTotpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.enableTotp'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersEnableTotp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.enableTotp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['users.enableTotp']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[0]
          options: Parameters<(typeof client.api.v1)['users.enableTotp']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersEnableTotpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersValidateTotpMutationKey() {
  return ['api', '/api/v1/users.validateTotp', 'POST'] as const
}

export function getPostApiV1UsersValidateTotpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.validateTotp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.validateTotp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersValidateTotpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.validateTotp'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersValidateTotp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.validateTotp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['users.validateTotp']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[0]
          options: Parameters<(typeof client.api.v1)['users.validateTotp']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersValidateTotpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersDisableTotpMutationKey() {
  return ['api', '/api/v1/users.disableTotp', 'POST'] as const
}

export function getPostApiV1UsersDisableTotpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.disableTotp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.disableTotp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersDisableTotpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.disableTotp'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersDisableTotp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.disableTotp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['users.disableTotp']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[0]
          options: Parameters<(typeof client.api.v1)['users.disableTotp']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersDisableTotpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersRegenerateTotpCodesMutationKey() {
  return ['api', '/api/v1/users.regenerateTotpCodes', 'POST'] as const
}

export function getPostApiV1UsersRegenerateTotpCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[0]
      options: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersRegenerateTotpCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['users.regenerateTotpCodes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersRegenerateTotpCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[0]
          options: Parameters<(typeof client.api.v1)['users.regenerateTotpCodes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1UsersRegenerateTotpCodesMutationOptions<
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

export function getApiV1UsersTotpCodesRemainingQueryKey() {
  return ['api', '/api/v1/users.totpCodesRemaining'] as const
}

export function getApiV1UsersTotpCodesRemainingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.v1)['users.totpCodesRemaining']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersTotpCodesRemainingQueryKey>
  >({
    queryKey: getApiV1UsersTotpCodesRemainingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['users.totpCodesRemaining'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersTotpCodesRemaining<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersTotpCodesRemainingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.totpCodesRemaining']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1UsersTotpCodesRemainingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1UsersTotpCodesRemaining<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['users.totpCodesRemaining']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersTotpCodesRemainingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['users.totpCodesRemaining']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1UsersTotpCodesRemainingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1TwoFactorChallengesSendEmailCodeMutationKey() {
  return ['api', '/api/v1/twoFactorChallenges.sendEmailCode', 'POST'] as const
}

export function getPostApiV1TwoFactorChallengesSendEmailCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TwoFactorChallengesSendEmailCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['twoFactorChallenges.sendEmailCode'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TwoFactorChallengesSendEmailCode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']>[0]
          options?: Parameters<
            (typeof client.api.v1)['twoFactorChallenges.sendEmailCode']['post']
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
  const mutationDefaults = getPostApiV1TwoFactorChallengesSendEmailCodeMutationOptions<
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

export function getPostApiV1TwoFactorChallengesVerifyChallengeMutationKey() {
  return ['api', '/api/v1/twoFactorChallenges.verifyChallenge', 'POST'] as const
}

export function getPostApiV1TwoFactorChallengesVerifyChallengeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TwoFactorChallengesVerifyChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['twoFactorChallenges.verifyChallenge'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TwoFactorChallengesVerifyChallenge<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']>[0]
          options?: Parameters<
            (typeof client.api.v1)['twoFactorChallenges.verifyChallenge']['post']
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
  const mutationDefaults = getPostApiV1TwoFactorChallengesVerifyChallengeMutationOptions<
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
