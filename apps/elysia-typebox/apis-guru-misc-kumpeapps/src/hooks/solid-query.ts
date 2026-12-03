import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAppkeyKey() {
  return ['appkey'] as const
}

export function getAuthenticationKey() {
  return ['authentication'] as const
}

export function getAuthkeyKey() {
  return ['authkey'] as const
}

export function getKkidKey() {
  return ['kkid'] as const
}

export function getPutAppkeyMutationKey() {
  return ['appkey', '/appkey', 'PUT'] as const
}

export function getPutAppkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.appkey.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.appkey.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.appkey.put>[0]
      options: Parameters<typeof client.appkey.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appkey.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.appkey.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.appkey.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.appkey.put>[0]
            options: Parameters<typeof client.appkey.put>[1]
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
    const mutationDefaults = getPutAppkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppkeyMutationKey() {
  return ['appkey', '/appkey', 'POST'] as const
}

export function getPostAppkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.appkey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.appkey.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.appkey.post>[0]
      options: Parameters<typeof client.appkey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appkey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.appkey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.appkey.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.appkey.post>[0]
            options: Parameters<typeof client.appkey.post>[1]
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
    const mutationDefaults = getPostAppkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAppkeyMutationKey() {
  return ['appkey', '/appkey', 'PATCH'] as const
}

export function getPatchAppkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.appkey.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.appkey.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.appkey.patch>[0]
      options: Parameters<typeof client.appkey.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAppkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appkey.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.appkey.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.appkey.patch>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.appkey.patch>[0]
            options: Parameters<typeof client.appkey.patch>[1]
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
    const mutationDefaults = getPatchAppkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAuthenticationAppkeyMutationKey() {
  return ['authentication', '/authentication/appkey', 'PUT'] as const
}

export function getPutAuthenticationAppkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.appkey.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authentication.appkey.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.authentication.appkey.put>[0]
      options: Parameters<typeof client.authentication.appkey.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthenticationAppkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authentication.appkey.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAuthenticationAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.appkey.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication.appkey.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.authentication.appkey.put>[0]
            options: Parameters<typeof client.authentication.appkey.put>[1]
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
    const mutationDefaults = getPutAuthenticationAppkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthenticationAppkeyMutationKey() {
  return ['authentication', '/authentication/appkey', 'POST'] as const
}

export function getPostAuthenticationAppkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.appkey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authentication.appkey.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.authentication.appkey.post>[0]
      options: Parameters<typeof client.authentication.appkey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthenticationAppkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authentication.appkey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthenticationAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.appkey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication.appkey.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.authentication.appkey.post>[0]
            options: Parameters<typeof client.authentication.appkey.post>[1]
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
    const mutationDefaults = getPostAuthenticationAppkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAuthenticationAppkeyMutationKey() {
  return ['authentication', '/authentication/appkey', 'PATCH'] as const
}

export function getPatchAuthenticationAppkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.appkey.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.authentication.appkey.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.authentication.appkey.patch>[0]
      options: Parameters<typeof client.authentication.appkey.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthenticationAppkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authentication.appkey.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAuthenticationAppkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.appkey.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication.appkey.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.authentication.appkey.patch>[0]
            options: Parameters<typeof client.authentication.appkey.patch>[1]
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
    const mutationDefaults = getPatchAuthenticationAppkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthenticationAuthkeyQueryKey(
  options: Parameters<typeof client.authentication.authkey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authentication', '/authentication/authkey', keyArgs] as const
}

export function getAuthenticationAuthkeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.authentication.authkey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.get>>['error'], null>,
>(options: Parameters<typeof client.authentication.authkey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authentication.authkey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthenticationAuthkeyQueryKey>
  >({
    queryKey: getAuthenticationAuthkeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authentication.authkey.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthenticationAuthkey<
  TData = Extract<
    Awaited<ReturnType<typeof client.authentication.authkey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication.authkey.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthenticationAuthkeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.authentication.authkey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuthenticationAuthkeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAuthenticationAuthkeyMutationKey() {
  return ['authentication', '/authentication/authkey', 'PUT'] as const
}

export function getPutAuthenticationAuthkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authentication.authkey.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.authentication.authkey.put>[0]
      options: Parameters<typeof client.authentication.authkey.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthenticationAuthkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authentication.authkey.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAuthenticationAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication.authkey.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.authentication.authkey.put>[0]
            options: Parameters<typeof client.authentication.authkey.put>[1]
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
    const mutationDefaults = getPutAuthenticationAuthkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthenticationAuthkeyMutationKey() {
  return ['authentication', '/authentication/authkey', 'POST'] as const
}

export function getPostAuthenticationAuthkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.authentication.authkey.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.authentication.authkey.post>[0]
      options: Parameters<typeof client.authentication.authkey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthenticationAuthkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authentication.authkey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthenticationAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication.authkey.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.authentication.authkey.post>[0]
            options: Parameters<typeof client.authentication.authkey.post>[1]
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
    const mutationDefaults = getPostAuthenticationAuthkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAuthenticationAuthkeyMutationKey() {
  return ['authentication', '/authentication/authkey', 'PATCH'] as const
}

export function getPatchAuthenticationAuthkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.authentication.authkey.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.authentication.authkey.patch>[0]
      options: Parameters<typeof client.authentication.authkey.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthenticationAuthkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authentication.authkey.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAuthenticationAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.authkey.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication.authkey.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.authentication.authkey.patch>[0]
            options: Parameters<typeof client.authentication.authkey.patch>[1]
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
    const mutationDefaults = getPatchAuthenticationAuthkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAuthenticationVerifyotpQueryKey(
  options: Parameters<typeof client.authentication.verifyotp.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authentication', '/authentication/verifyotp', keyArgs] as const
}

export function getAuthenticationVerifyotpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.authentication.verifyotp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.verifyotp.get>>['error'], null>,
>(options: Parameters<typeof client.authentication.verifyotp.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.authentication.verifyotp.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthenticationVerifyotpQueryKey>
  >({
    queryKey: getAuthenticationVerifyotpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authentication.verifyotp.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthenticationVerifyotp<
  TData = Extract<
    Awaited<ReturnType<typeof client.authentication.verifyotp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authentication.verifyotp.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.authentication.verifyotp.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAuthenticationVerifyotpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.authentication.verifyotp.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuthenticationVerifyotpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAuthkeyQueryKey(options: Parameters<typeof client.authkey.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authkey', '/authkey', keyArgs] as const
}

export function getAuthkeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.authkey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.get>>['error'], null>,
>(options: Parameters<typeof client.authkey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authkey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthkeyQueryKey>
  >({
    queryKey: getAuthkeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authkey.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAuthkey<
  TData = Extract<Awaited<ReturnType<typeof client.authkey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.authkey.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAuthkeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.authkey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuthkeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAuthkeyMutationKey() {
  return ['authkey', '/authkey', 'PUT'] as const
}

export function getPutAuthkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authkey.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.authkey.put>[0]
      options: Parameters<typeof client.authkey.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAuthkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authkey.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.authkey.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.authkey.put>[0]
            options: Parameters<typeof client.authkey.put>[1]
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
    const mutationDefaults = getPutAuthkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthkeyMutationKey() {
  return ['authkey', '/authkey', 'POST'] as const
}

export function getPostAuthkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authkey.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.authkey.post>[0]
      options: Parameters<typeof client.authkey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authkey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.authkey.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.authkey.post>[0]
            options: Parameters<typeof client.authkey.post>[1]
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
    const mutationDefaults = getPostAuthkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAuthkeyMutationKey() {
  return ['authkey', '/authkey', 'PATCH'] as const
}

export function getPatchAuthkeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authkey.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.authkey.patch>[0]
      options: Parameters<typeof client.authkey.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authkey.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAuthkey<
  TError = Exclude<Awaited<ReturnType<typeof client.authkey.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.authkey.patch>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.authkey.patch>[0]
            options: Parameters<typeof client.authkey.patch>[1]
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
    const mutationDefaults = getPatchAuthkeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKkidAllowanceQueryKey(options: Parameters<typeof client.kkid.allowance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/allowance', keyArgs] as const
}

export function getKkidAllowanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.allowance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.allowance.get>>['error'], null>,
>(options: Parameters<typeof client.kkid.allowance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.allowance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKkidAllowanceQueryKey>
  >({
    queryKey: getKkidAllowanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kkid.allowance.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKkidAllowance<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.allowance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.allowance.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.allowance.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKkidAllowanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.kkid.allowance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getKkidAllowanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostKkidAllowanceMutationKey() {
  return ['kkid', '/kkid/allowance', 'POST'] as const
}

export function getPostKkidAllowanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.allowance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.allowance.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.allowance.post>[0]
      options: Parameters<typeof client.kkid.allowance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKkidAllowanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.allowance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKkidAllowance<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.allowance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.allowance.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.allowance.post>[0]
            options: Parameters<typeof client.kkid.allowance.post>[1]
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
    const mutationDefaults = getPostKkidAllowanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKkidApnsMutationKey() {
  return ['kkid', '/kkid/apns', 'POST'] as const
}

export function getPostKkidApnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.apns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.apns.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.apns.post>[0]
      options: Parameters<typeof client.kkid.apns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKkidApnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.apns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKkidApns<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.apns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.apns.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.apns.post>[0]
            options: Parameters<typeof client.kkid.apns.post>[1]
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
    const mutationDefaults = getPostKkidApnsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKkidChorelistQueryKey(
  options?: Parameters<typeof client.kkid.chorelist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/chorelist', keyArgs] as const
}

export function getKkidChorelistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.chorelist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.get>>['error'], null>,
>(options?: Parameters<typeof client.kkid.chorelist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.chorelist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKkidChorelistQueryKey>
  >({
    queryKey: getKkidChorelistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kkid.chorelist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKkidChorelist<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.chorelist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.chorelist.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKkidChorelistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kkid.chorelist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKkidChorelistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutKkidChorelistMutationKey() {
  return ['kkid', '/kkid/chorelist', 'PUT'] as const
}

export function getPutKkidChorelistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.chorelist.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.chorelist.put>[0]
      options: Parameters<typeof client.kkid.chorelist.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKkidChorelistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.chorelist.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKkidChorelist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.chorelist.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.chorelist.put>[0]
            options: Parameters<typeof client.kkid.chorelist.put>[1]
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
    const mutationDefaults = getPutKkidChorelistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKkidChorelistMutationKey() {
  return ['kkid', '/kkid/chorelist', 'POST'] as const
}

export function getPostKkidChorelistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.chorelist.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.chorelist.post>[0]
      options: Parameters<typeof client.kkid.chorelist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKkidChorelistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.chorelist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKkidChorelist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.chorelist.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.chorelist.post>[0]
            options: Parameters<typeof client.kkid.chorelist.post>[1]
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
    const mutationDefaults = getPostKkidChorelistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteKkidChorelistMutationKey() {
  return ['kkid', '/kkid/chorelist', 'DELETE'] as const
}

export function getDeleteKkidChorelistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.chorelist.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.chorelist.delete>[0]
      options: Parameters<typeof client.kkid.chorelist.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKkidChorelistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.chorelist.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteKkidChorelist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.chorelist.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.kkid.chorelist.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.chorelist.delete>[0]
            options: Parameters<typeof client.kkid.chorelist.delete>[1]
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
    const mutationDefaults = getDeleteKkidChorelistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKkidMasteruserMutationKey() {
  return ['kkid', '/kkid/masteruser', 'POST'] as const
}

export function getPostKkidMasteruserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.masteruser.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.masteruser.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.masteruser.post>[0]
      options: Parameters<typeof client.kkid.masteruser.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKkidMasteruserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.masteruser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKkidMasteruser<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.masteruser.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.masteruser.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.masteruser.post>[0]
            options: Parameters<typeof client.kkid.masteruser.post>[1]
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
    const mutationDefaults = getPostKkidMasteruserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKkidShareQueryKey(options: Parameters<typeof client.kkid.share.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/share', keyArgs] as const
}

export function getKkidShareQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.share.get>>['error'], null>,
>(options: Parameters<typeof client.kkid.share.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.share.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKkidShareQueryKey>
  >({
    queryKey: getKkidShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kkid.share.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKkidShare<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.share.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.share.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.share.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKkidShareQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.kkid.share.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getKkidShareQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getKkidUserQueryKey(options?: Parameters<typeof client.kkid.user.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/user', keyArgs] as const
}

export function getKkidUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.user.get>>['error'], null>,
>(options?: Parameters<typeof client.kkid.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKkidUserQueryKey>
  >({
    queryKey: getKkidUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kkid.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKkidUser<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKkidUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kkid.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKkidUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getKkidUserlistQueryKey(options?: Parameters<typeof client.kkid.userlist.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/userlist', keyArgs] as const
}

export function getKkidUserlistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.userlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.get>>['error'], null>,
>(options?: Parameters<typeof client.kkid.userlist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.userlist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKkidUserlistQueryKey>
  >({
    queryKey: getKkidUserlistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kkid.userlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKkidUserlist<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.userlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.userlist.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKkidUserlistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kkid.userlist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKkidUserlistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutKkidUserlistMutationKey() {
  return ['kkid', '/kkid/userlist', 'PUT'] as const
}

export function getPutKkidUserlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.userlist.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.userlist.put>[0]
      options: Parameters<typeof client.kkid.userlist.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKkidUserlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.userlist.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKkidUserlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.userlist.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.userlist.put>[0]
            options: Parameters<typeof client.kkid.userlist.put>[1]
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
    const mutationDefaults = getPutKkidUserlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKkidUserlistMutationKey() {
  return ['kkid', '/kkid/userlist', 'POST'] as const
}

export function getPostKkidUserlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.userlist.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.userlist.post>[0]
      options: Parameters<typeof client.kkid.userlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKkidUserlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.userlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKkidUserlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.userlist.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.userlist.post>[0]
            options: Parameters<typeof client.kkid.userlist.post>[1]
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
    const mutationDefaults = getPostKkidUserlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteKkidUserlistMutationKey() {
  return ['kkid', '/kkid/userlist', 'DELETE'] as const
}

export function getDeleteKkidUserlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.userlist.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.userlist.delete>[0]
      options: Parameters<typeof client.kkid.userlist.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKkidUserlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.userlist.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteKkidUserlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.userlist.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.userlist.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.userlist.delete>[0]
            options: Parameters<typeof client.kkid.userlist.delete>[1]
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
    const mutationDefaults = getDeleteKkidUserlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getKkidWishlistQueryKey(options?: Parameters<typeof client.kkid.wishlist.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kkid', '/kkid/wishlist', keyArgs] as const
}

export function getKkidWishlistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.wishlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.get>>['error'], null>,
>(options?: Parameters<typeof client.kkid.wishlist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.wishlist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKkidWishlistQueryKey>
  >({
    queryKey: getKkidWishlistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kkid.wishlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createKkidWishlist<
  TData = Extract<Awaited<ReturnType<typeof client.kkid.wishlist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.wishlist.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getKkidWishlistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kkid.wishlist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKkidWishlistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutKkidWishlistMutationKey() {
  return ['kkid', '/kkid/wishlist', 'PUT'] as const
}

export function getPutKkidWishlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.wishlist.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.wishlist.put>[0]
      options: Parameters<typeof client.kkid.wishlist.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKkidWishlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.wishlist.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutKkidWishlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.wishlist.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.wishlist.put>[0]
            options: Parameters<typeof client.kkid.wishlist.put>[1]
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
    const mutationDefaults = getPutKkidWishlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostKkidWishlistMutationKey() {
  return ['kkid', '/kkid/wishlist', 'POST'] as const
}

export function getPostKkidWishlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.wishlist.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.wishlist.post>[0]
      options: Parameters<typeof client.kkid.wishlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKkidWishlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.wishlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostKkidWishlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.wishlist.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.wishlist.post>[0]
            options: Parameters<typeof client.kkid.wishlist.post>[1]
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
    const mutationDefaults = getPostKkidWishlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteKkidWishlistMutationKey() {
  return ['kkid', '/kkid/wishlist', 'DELETE'] as const
}

export function getDeleteKkidWishlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kkid.wishlist.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.kkid.wishlist.delete>[0]
      options: Parameters<typeof client.kkid.wishlist.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKkidWishlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kkid.wishlist.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteKkidWishlist<
  TError = Exclude<Awaited<ReturnType<typeof client.kkid.wishlist.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.kkid.wishlist.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.kkid.wishlist.delete>[0]
            options: Parameters<typeof client.kkid.wishlist.delete>[1]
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
    const mutationDefaults = getDeleteKkidWishlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
