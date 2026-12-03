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

export function getActionAssumeRoleKey() {
  return ['#Action=AssumeRole'] as const
}

export function getActionAssumeRoleWithSAMLKey() {
  return ['#Action=AssumeRoleWithSAML'] as const
}

export function getActionAssumeRoleWithWebIdentityKey() {
  return ['#Action=AssumeRoleWithWebIdentity'] as const
}

export function getActionDecodeAuthorizationMessageKey() {
  return ['#Action=DecodeAuthorizationMessage'] as const
}

export function getActionGetAccessKeyInfoKey() {
  return ['#Action=GetAccessKeyInfo'] as const
}

export function getActionGetCallerIdentityKey() {
  return ['#Action=GetCallerIdentity'] as const
}

export function getActionGetFederationTokenKey() {
  return ['#Action=GetFederationToken'] as const
}

export function getActionGetSessionTokenKey() {
  return ['#Action=GetSessionToken'] as const
}

export function getActionAssumeRoleQueryKey(
  options: Parameters<(typeof client)['#Action=AssumeRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AssumeRole', '/#Action=AssumeRole', keyArgs] as const
}

export function getActionAssumeRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AssumeRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAssumeRoleQueryKey>
  >({
    queryKey: getActionAssumeRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AssumeRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAssumeRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssumeRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssumeRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAssumeRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAssumeRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssumeRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssumeRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAssumeRoleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionAssumeRoleMutationKey() {
  return ['#Action=AssumeRole', '/#Action=AssumeRole', 'POST'] as const
}

export function getPostActionAssumeRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AssumeRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=AssumeRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAssumeRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AssumeRole'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAssumeRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AssumeRole']['post']>[0]
          options: Parameters<(typeof client)['#Action=AssumeRole']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAssumeRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAssumeRoleWithSAMLQueryKey(
  options: Parameters<(typeof client)['#Action=AssumeRoleWithSAML']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AssumeRoleWithSAML', '/#Action=AssumeRoleWithSAML', keyArgs] as const
}

export function getActionAssumeRoleWithSAMLQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AssumeRoleWithSAML']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAssumeRoleWithSAMLQueryKey>
  >({
    queryKey: getActionAssumeRoleWithSAMLQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AssumeRoleWithSAML'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAssumeRoleWithSAML<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssumeRoleWithSAMLQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssumeRoleWithSAML']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAssumeRoleWithSAMLQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAssumeRoleWithSAML<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssumeRoleWithSAMLQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssumeRoleWithSAML']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAssumeRoleWithSAMLQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionAssumeRoleWithSAMLMutationKey() {
  return ['#Action=AssumeRoleWithSAML', '/#Action=AssumeRoleWithSAML', 'POST'] as const
}

export function getPostActionAssumeRoleWithSAMLMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AssumeRoleWithSAML']['post']>[0]
      options: Parameters<(typeof client)['#Action=AssumeRoleWithSAML']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAssumeRoleWithSAMLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AssumeRoleWithSAML'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAssumeRoleWithSAML<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AssumeRoleWithSAML']['post']>[0]
          options: Parameters<(typeof client)['#Action=AssumeRoleWithSAML']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAssumeRoleWithSAMLMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAssumeRoleWithWebIdentityQueryKey(
  options: Parameters<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AssumeRoleWithWebIdentity',
    '/#Action=AssumeRoleWithWebIdentity',
    keyArgs,
  ] as const
}

export function getActionAssumeRoleWithWebIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAssumeRoleWithWebIdentityQueryKey>
  >({
    queryKey: getActionAssumeRoleWithWebIdentityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AssumeRoleWithWebIdentity'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAssumeRoleWithWebIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssumeRoleWithWebIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAssumeRoleWithWebIdentityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAssumeRoleWithWebIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssumeRoleWithWebIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAssumeRoleWithWebIdentityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAssumeRoleWithWebIdentityMutationKey() {
  return [
    '#Action=AssumeRoleWithWebIdentity',
    '/#Action=AssumeRoleWithWebIdentity',
    'POST',
  ] as const
}

export function getPostActionAssumeRoleWithWebIdentityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AssumeRoleWithWebIdentity']['post']>[0]
      options: Parameters<(typeof client)['#Action=AssumeRoleWithWebIdentity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAssumeRoleWithWebIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AssumeRoleWithWebIdentity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAssumeRoleWithWebIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AssumeRoleWithWebIdentity']['post']>[0]
          options: Parameters<(typeof client)['#Action=AssumeRoleWithWebIdentity']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAssumeRoleWithWebIdentityMutationOptions<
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

export function getActionDecodeAuthorizationMessageQueryKey(
  options: Parameters<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DecodeAuthorizationMessage',
    '/#Action=DecodeAuthorizationMessage',
    keyArgs,
  ] as const
}

export function getActionDecodeAuthorizationMessageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDecodeAuthorizationMessageQueryKey>
  >({
    queryKey: getActionDecodeAuthorizationMessageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DecodeAuthorizationMessage'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDecodeAuthorizationMessage<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDecodeAuthorizationMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDecodeAuthorizationMessageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDecodeAuthorizationMessage<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDecodeAuthorizationMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDecodeAuthorizationMessageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDecodeAuthorizationMessageMutationKey() {
  return [
    '#Action=DecodeAuthorizationMessage',
    '/#Action=DecodeAuthorizationMessage',
    'POST',
  ] as const
}

export function getPostActionDecodeAuthorizationMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DecodeAuthorizationMessage']['post']>[0]
      options: Parameters<(typeof client)['#Action=DecodeAuthorizationMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDecodeAuthorizationMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DecodeAuthorizationMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDecodeAuthorizationMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DecodeAuthorizationMessage']['post']>[0]
          options: Parameters<(typeof client)['#Action=DecodeAuthorizationMessage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDecodeAuthorizationMessageMutationOptions<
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

export function getActionGetAccessKeyInfoQueryKey(
  options: Parameters<(typeof client)['#Action=GetAccessKeyInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetAccessKeyInfo', '/#Action=GetAccessKeyInfo', keyArgs] as const
}

export function getActionGetAccessKeyInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetAccessKeyInfo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetAccessKeyInfoQueryKey>
  >({
    queryKey: getActionGetAccessKeyInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetAccessKeyInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetAccessKeyInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccessKeyInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccessKeyInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetAccessKeyInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetAccessKeyInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetAccessKeyInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccessKeyInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetAccessKeyInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetAccessKeyInfoMutationKey() {
  return ['#Action=GetAccessKeyInfo', '/#Action=GetAccessKeyInfo', 'POST'] as const
}

export function getPostActionGetAccessKeyInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetAccessKeyInfo']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetAccessKeyInfo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetAccessKeyInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetAccessKeyInfo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetAccessKeyInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetAccessKeyInfo']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetAccessKeyInfo']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetAccessKeyInfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetCallerIdentityQueryKey(
  options: Parameters<(typeof client)['#Action=GetCallerIdentity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetCallerIdentity', '/#Action=GetCallerIdentity', keyArgs] as const
}

export function getActionGetCallerIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetCallerIdentity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetCallerIdentityQueryKey>
  >({
    queryKey: getActionGetCallerIdentityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetCallerIdentity'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetCallerIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetCallerIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetCallerIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetCallerIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetCallerIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetCallerIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetCallerIdentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetCallerIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetCallerIdentityMutationKey() {
  return ['#Action=GetCallerIdentity', '/#Action=GetCallerIdentity', 'POST'] as const
}

export function getPostActionGetCallerIdentityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetCallerIdentity']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetCallerIdentity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetCallerIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetCallerIdentity'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetCallerIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetCallerIdentity']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetCallerIdentity']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetCallerIdentityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetFederationTokenQueryKey(
  options: Parameters<(typeof client)['#Action=GetFederationToken']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetFederationToken', '/#Action=GetFederationToken', keyArgs] as const
}

export function getActionGetFederationTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetFederationToken']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetFederationTokenQueryKey>
  >({
    queryKey: getActionGetFederationTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetFederationToken'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetFederationToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetFederationTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetFederationToken']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetFederationTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetFederationToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetFederationTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetFederationToken']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetFederationTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetFederationTokenMutationKey() {
  return ['#Action=GetFederationToken', '/#Action=GetFederationToken', 'POST'] as const
}

export function getPostActionGetFederationTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetFederationToken']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetFederationToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetFederationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetFederationToken'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetFederationToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetFederationToken']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetFederationToken']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetFederationTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetSessionTokenQueryKey(
  options: Parameters<(typeof client)['#Action=GetSessionToken']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetSessionToken', '/#Action=GetSessionToken', keyArgs] as const
}

export function getActionGetSessionTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetSessionToken']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetSessionTokenQueryKey>
  >({
    queryKey: getActionGetSessionTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetSessionToken'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetSessionToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSessionTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSessionToken']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionGetSessionTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionGetSessionToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetSessionTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSessionToken']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionGetSessionTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionGetSessionTokenMutationKey() {
  return ['#Action=GetSessionToken', '/#Action=GetSessionToken', 'POST'] as const
}

export function getPostActionGetSessionTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetSessionToken']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetSessionToken']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetSessionTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetSessionToken'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetSessionToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetSessionToken']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetSessionToken']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetSessionTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
