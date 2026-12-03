import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getAnythingApiKeyQueryKey() {
  return ['anything', '/anything/apiKey'] as const
}

export function getAnythingApiKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.apiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.apiKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.apiKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingApiKeyQueryKey>
  >({
    queryKey: getAnythingApiKeyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.apiKey.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnythingApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.anything.apiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.anything.apiKey.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAnythingApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.apiKey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAnythingApiKeyMutationKey() {
  return ['anything', '/anything/apiKey', 'PUT'] as const
}

export function getPutAnythingApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.apiKey.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.apiKey.put>[0]
      options?: Parameters<typeof client.anything.apiKey.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.apiKey.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAnythingApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.apiKey.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.apiKey.put>[0]
            options?: Parameters<typeof client.anything.apiKey.put>[1]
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
    const mutationDefaults = getPutAnythingApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingApiKeyMutationKey() {
  return ['anything', '/anything/apiKey', 'POST'] as const
}

export function getPostAnythingApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.apiKey.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.apiKey.post>[0]
      options?: Parameters<typeof client.anything.apiKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.apiKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.apiKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.apiKey.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.apiKey.post>[0]
            options?: Parameters<typeof client.anything.apiKey.post>[1]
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
    const mutationDefaults = getPostAnythingApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingBasicMutationKey() {
  return ['anything', '/anything/basic', 'POST'] as const
}

export function getPostAnythingBasicMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.basic.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.basic.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.basic.post>[0]
      options?: Parameters<typeof client.anything.basic.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingBasicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.basic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingBasic<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.basic.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.basic.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.basic.post>[0]
            options?: Parameters<typeof client.anything.basic.post>[1]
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
    const mutationDefaults = getPostAnythingBasicMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAnythingBearerMutationKey() {
  return ['anything', '/anything/bearer', 'PUT'] as const
}

export function getPutAnythingBearerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.bearer.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.bearer.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.bearer.put>[0]
      options?: Parameters<typeof client.anything.bearer.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.bearer.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAnythingBearer<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.bearer.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.bearer.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.bearer.put>[0]
            options?: Parameters<typeof client.anything.bearer.put>[1]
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
    const mutationDefaults = getPutAnythingBearerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingBearerMutationKey() {
  return ['anything', '/anything/bearer', 'POST'] as const
}

export function getPostAnythingBearerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.bearer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.bearer.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.bearer.post>[0]
      options?: Parameters<typeof client.anything.bearer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.bearer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingBearer<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.bearer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.bearer.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.bearer.post>[0]
            options?: Parameters<typeof client.anything.bearer.post>[1]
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
    const mutationDefaults = getPostAnythingBearerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAnythingOauth2QueryKey() {
  return ['anything', '/anything/oauth2'] as const
}

export function getAnythingOauth2QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.oauth2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.oauth2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingOauth2QueryKey>
  >({
    queryKey: getAnythingOauth2QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.oauth2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnythingOauth2<
  TData = Extract<Awaited<ReturnType<typeof client.anything.oauth2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.anything.oauth2.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAnythingOauth2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.oauth2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingOauth2QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAnythingOauth2MutationKey() {
  return ['anything', '/anything/oauth2', 'PUT'] as const
}

export function getPutAnythingOauth2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.oauth2.put>[0]
      options?: Parameters<typeof client.anything.oauth2.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingOauth2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.oauth2.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.oauth2.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.oauth2.put>[0]
            options?: Parameters<typeof client.anything.oauth2.put>[1]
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
    const mutationDefaults = getPutAnythingOauth2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingOauth2MutationKey() {
  return ['anything', '/anything/oauth2', 'POST'] as const
}

export function getPostAnythingOauth2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.oauth2.post>[0]
      options?: Parameters<typeof client.anything.oauth2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingOauth2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.oauth2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.oauth2.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.oauth2.post>[0]
            options?: Parameters<typeof client.anything.oauth2.post>[1]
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
    const mutationDefaults = getPostAnythingOauth2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAnythingOauth2MutationKey() {
  return ['anything', '/anything/oauth2', 'DELETE'] as const
}

export function getDeleteAnythingOauth2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.oauth2.delete>[0]
      options?: Parameters<typeof client.anything.oauth2.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnythingOauth2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.oauth2.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.oauth2.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.oauth2.delete>[0]
            options?: Parameters<typeof client.anything.oauth2.delete>[1]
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
    const mutationDefaults = getDeleteAnythingOauth2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAnythingOauth2MutationKey() {
  return ['anything', '/anything/oauth2', 'PATCH'] as const
}

export function getPatchAnythingOauth2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.oauth2.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.oauth2.patch>[0]
      options?: Parameters<typeof client.anything.oauth2.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingOauth2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.oauth2.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAnythingOauth2<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.oauth2.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.oauth2.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.oauth2.patch>[0]
            options?: Parameters<typeof client.anything.oauth2.patch>[1]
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
    const mutationDefaults = getPatchAnythingOauth2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingOpenIdConnectMutationKey() {
  return ['anything', '/anything/openIdConnect', 'POST'] as const
}

export function getPostAnythingOpenIdConnectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.openIdConnect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.openIdConnect.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.openIdConnect.post>[0]
      options?: Parameters<typeof client.anything.openIdConnect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingOpenIdConnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.openIdConnect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingOpenIdConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.openIdConnect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.openIdConnect.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.openIdConnect.post>[0]
            options?: Parameters<typeof client.anything.openIdConnect.post>[1]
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
    const mutationDefaults = getPostAnythingOpenIdConnectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingNoAuthMutationKey() {
  return ['anything', '/anything/no-auth', 'POST'] as const
}

export function getPostAnythingNoAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.anything)['no-auth']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['no-auth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.anything)['no-auth']['post']>[0]
      options?: Parameters<(typeof client.anything)['no-auth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingNoAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['no-auth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingNoAuth<
  TError = Exclude<Awaited<ReturnType<(typeof client.anything)['no-auth']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['no-auth']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.anything)['no-auth']['post']>[0]
            options?: Parameters<(typeof client.anything)['no-auth']['post']>[1]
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
    const mutationDefaults = getPostAnythingNoAuthMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAnythingOptionalAuthQueryKey() {
  return ['anything', '/anything/optional-auth'] as const
}

export function getAnythingOptionalAuthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.anything)['optional-auth']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingOptionalAuthQueryKey>
  >({
    queryKey: getAnythingOptionalAuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything['optional-auth'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnythingOptionalAuth<
  TData = Extract<
    Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['optional-auth']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAnythingOptionalAuthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.anything)['optional-auth']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingOptionalAuthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostStatus401MutationKey() {
  return ['status', '/status/401', 'POST'] as const
}

export function getPostStatus401MutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['401']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.status)['401']['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client.status)['401']['post']>[0]
      options?: Parameters<(typeof client.status)['401']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatus401MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.status['401'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostStatus401<
  TError = Exclude<Awaited<ReturnType<(typeof client.status)['401']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.status)['401']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.status)['401']['post']>[0]
            options?: Parameters<(typeof client.status)['401']['post']>[1]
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
    const mutationDefaults = getPostStatus401MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
