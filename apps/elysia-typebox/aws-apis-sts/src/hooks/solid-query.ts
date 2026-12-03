import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createActionAssumeRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionAssumeRoleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssumeRole']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionAssumeRoleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionAssumeRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRole']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionAssumeRoleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionAssumeRoleWithSAML<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionAssumeRoleWithSAMLQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssumeRoleWithSAML']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionAssumeRoleWithSAMLQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionAssumeRoleWithSAML<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithSAML']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionAssumeRoleWithSAMLMutationOptions<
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

export function createActionAssumeRoleWithWebIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionAssumeRoleWithWebIdentityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssumeRoleWithWebIdentity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionAssumeRoleWithWebIdentityQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionAssumeRoleWithWebIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssumeRoleWithWebIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionAssumeRoleWithWebIdentityMutationOptions<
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

export function createActionDecodeAuthorizationMessage<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionDecodeAuthorizationMessageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DecodeAuthorizationMessage']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDecodeAuthorizationMessageQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostActionDecodeAuthorizationMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DecodeAuthorizationMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDecodeAuthorizationMessageMutationOptions<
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

export function createActionGetAccessKeyInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetAccessKeyInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetAccessKeyInfo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetAccessKeyInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionGetAccessKeyInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetAccessKeyInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetAccessKeyInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createActionGetCallerIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetCallerIdentityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetCallerIdentity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetCallerIdentityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionGetCallerIdentity<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetCallerIdentity']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetCallerIdentityMutationOptions<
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

export function createActionGetFederationToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetFederationTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetFederationToken']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetFederationTokenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionGetFederationToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetFederationToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetFederationTokenMutationOptions<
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

export function createActionGetSessionToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getActionGetSessionTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetSessionToken']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionGetSessionTokenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostActionGetSessionToken<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetSessionToken']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionGetSessionTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
