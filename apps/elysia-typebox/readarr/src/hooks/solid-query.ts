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

export function getContentKey() {
  return ['content'] as const
}

export function getFeedKey() {
  return ['feed'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getPathKey() {
  return ['{path}'] as const
}

export function getApiQueryKey() {
  return ['api', '/api'] as const
}

export function getApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(options?: Parameters<typeof client.api.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQueryKey>
  >({
    queryKey: getApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApi<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLoginQueryKey() {
  return ['login', '/login'] as const
}

export function getLoginQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(options?: Parameters<typeof client.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLoginQueryKey>
  >({
    queryKey: getLoginQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogin<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLoginQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.login.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLoginQueryOptions<TData, TError>(clientOptions), ...query }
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

export function getLogoutQueryKey() {
  return ['logout', '/logout'] as const
}

export function getLogoutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogoutQueryKey>
  >({
    queryKey: getLogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLogout<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLogoutQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logout.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLogoutQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1AuthorQueryKey() {
  return ['api', '/api/v1/author'] as const
}

export function getApiV1AuthorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.author.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.author.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.author.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AuthorQueryKey>
  >({
    queryKey: getApiV1AuthorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.author.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Author<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.author.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.author.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AuthorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.author.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1AuthorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1AuthorMutationKey() {
  return ['api', '/api/v1/author', 'POST'] as const
}

export function getPostApiV1AuthorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.author.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.author.post>[0]
      options?: Parameters<typeof client.api.v1.author.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AuthorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.author.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Author<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.author.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.author.post>[0]
            options?: Parameters<typeof client.api.v1.author.post>[1]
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
    const mutationDefaults = getPostApiV1AuthorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1AuthorIdQueryKey(params: Parameters<typeof client.api.v1.author>[0]) {
  return ['api', '/api/v1/author/{id}', params] as const
}

export function getApiV1AuthorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.author>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.author>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AuthorIdQueryKey>
  >({
    queryKey: getApiV1AuthorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .author(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AuthorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.author>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AuthorIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.author>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1AuthorIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1AuthorIdMutationKey() {
  return ['api', '/api/v1/author/{id}', 'PUT'] as const
}

export function getPutApiV1AuthorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.author>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.author>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.author>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AuthorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.author(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1AuthorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.author>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.author>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.author>['put']>[1]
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
    const mutationDefaults = getPutApiV1AuthorIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1AuthorIdMutationKey() {
  return ['api', '/api/v1/author/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AuthorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.author>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.author>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.author>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AuthorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.author(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1AuthorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.author>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.author>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.author>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.author>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1AuthorIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1AuthorEditorMutationKey() {
  return ['api', '/api/v1/author/editor', 'PUT'] as const
}

export function getPutApiV1AuthorEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.author.editor.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.author.editor.put>[0]
      options?: Parameters<typeof client.api.v1.author.editor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AuthorEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.author.editor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1AuthorEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.author.editor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.author.editor.put>[0]
            options?: Parameters<typeof client.api.v1.author.editor.put>[1]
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
    const mutationDefaults = getPutApiV1AuthorEditorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1AuthorEditorMutationKey() {
  return ['api', '/api/v1/author/editor', 'DELETE'] as const
}

export function getDeleteApiV1AuthorEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.author.editor.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.author.editor.delete>[0]
      options?: Parameters<typeof client.api.v1.author.editor.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AuthorEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.author.editor.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1AuthorEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.author.editor.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.author.editor.delete>[0]
            options?: Parameters<typeof client.api.v1.author.editor.delete>[1]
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
    const mutationDefaults = getDeleteApiV1AuthorEditorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1AuthorLookupQueryKey(
  options?: Parameters<typeof client.api.v1.author.lookup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/author/lookup', keyArgs] as const
}

export function getApiV1AuthorLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.author.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.lookup.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.author.lookup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.author.lookup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AuthorLookupQueryKey>
  >({
    queryKey: getApiV1AuthorLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.author.lookup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AuthorLookup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.author.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.author.lookup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.author.lookup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AuthorLookupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.author.lookup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1AuthorLookupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SystemBackupQueryKey() {
  return ['api', '/api/v1/system/backup'] as const
}

export function getApiV1SystemBackupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.backup.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.system.backup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.system.backup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemBackupQueryKey>
  >({
    queryKey: getApiV1SystemBackupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.system.backup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SystemBackup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.backup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.backup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SystemBackupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.backup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SystemBackupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiV1SystemBackupIdMutationKey() {
  return ['api', '/api/v1/system/backup/{id}', 'DELETE'] as const
}

export function getDeleteApiV1SystemBackupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.system.backup>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.system.backup>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.system.backup>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SystemBackupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system.backup(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SystemBackupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.system.backup>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.system.backup>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.system.backup>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1SystemBackupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SystemBackupRestoreIdMutationKey() {
  return ['api', '/api/v1/system/backup/restore/{id}', 'POST'] as const
}

export function getPostApiV1SystemBackupRestoreIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.system.backup.restore>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup.restore>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.system.backup.restore>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.system.backup.restore>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SystemBackupRestoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system.backup.restore(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SystemBackupRestoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.system.backup.restore>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup.restore>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.system.backup.restore>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.system.backup.restore>['post']>[1]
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
    const mutationDefaults = getPostApiV1SystemBackupRestoreIdMutationOptions<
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

export function getPostApiV1SystemBackupRestoreUploadMutationKey() {
  return ['api', '/api/v1/system/backup/restore/upload', 'POST'] as const
}

export function getPostApiV1SystemBackupRestoreUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.system.backup.restore.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.backup.restore.upload.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.system.backup.restore.upload.post>[0]
      options?: Parameters<typeof client.api.v1.system.backup.restore.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SystemBackupRestoreUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system.backup.restore.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SystemBackupRestoreUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.system.backup.restore.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.backup.restore.upload.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.system.backup.restore.upload.post>[0]
            options?: Parameters<typeof client.api.v1.system.backup.restore.upload.post>[1]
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
    const mutationDefaults = getPostApiV1SystemBackupRestoreUploadMutationOptions<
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

export function getApiV1BlocklistQueryKey(
  options?: Parameters<typeof client.api.v1.blocklist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/blocklist', keyArgs] as const
}

export function getApiV1BlocklistQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.blocklist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BlocklistQueryKey>
  >({
    queryKey: getApiV1BlocklistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.blocklist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Blocklist<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1BlocklistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.blocklist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1BlocklistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiV1BlocklistIdMutationKey() {
  return ['api', '/api/v1/blocklist/{id}', 'DELETE'] as const
}

export function getDeleteApiV1BlocklistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.blocklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.blocklist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.blocklist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.blocklist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.blocklist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BlocklistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.blocklist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1BlocklistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.blocklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.blocklist>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.blocklist>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.blocklist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.blocklist>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1BlocklistIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1BlocklistBulkMutationKey() {
  return ['api', '/api/v1/blocklist/bulk', 'DELETE'] as const
}

export function getDeleteApiV1BlocklistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.blocklist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.blocklist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.blocklist.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BlocklistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.blocklist.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1BlocklistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.blocklist.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.blocklist.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.blocklist.bulk.delete>[1]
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
    const mutationDefaults = getDeleteApiV1BlocklistBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1BookQueryKey(options?: Parameters<typeof client.api.v1.book.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/book', keyArgs] as const
}

export function getApiV1BookQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.book.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.book.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.book.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BookQueryKey>
  >({
    queryKey: getApiV1BookQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.book.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Book<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.book.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.book.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1BookQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.book.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1BookQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1BookMutationKey() {
  return ['api', '/api/v1/book', 'POST'] as const
}

export function getPostApiV1BookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.book.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.book.post>[0]
      options?: Parameters<typeof client.api.v1.book.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.book.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Book<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.book.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.book.post>[0]
            options?: Parameters<typeof client.api.v1.book.post>[1]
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
    const mutationDefaults = getPostApiV1BookMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1BookIdOverviewQueryKey(params: Parameters<typeof client.api.v1.book>[0]) {
  return ['api', '/api/v1/book/{id}/overview', params] as const
}

export function getApiV1BookIdOverviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['overview']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.book>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.book>['overview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['overview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BookIdOverviewQueryKey>
  >({
    queryKey: getApiV1BookIdOverviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .book(params)
        .overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1BookIdOverview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['overview']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.book>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['overview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1BookIdOverviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.book>['overview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1BookIdOverviewQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1BookIdQueryKey(params: Parameters<typeof client.api.v1.book>[0]) {
  return ['api', '/api/v1/book/{id}', params] as const
}

export function getApiV1BookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.book>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.book>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BookIdQueryKey>
  >({
    queryKey: getApiV1BookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .book(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1BookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.book>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1BookIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.book>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1BookIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1BookIdMutationKey() {
  return ['api', '/api/v1/book/{id}', 'PUT'] as const
}

export function getPutApiV1BookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.book>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.book>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.book>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.book(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1BookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.book>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.book>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.book>['put']>[1]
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
    const mutationDefaults = getPutApiV1BookIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1BookIdMutationKey() {
  return ['api', '/api/v1/book/{id}', 'DELETE'] as const
}

export function getDeleteApiV1BookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.book>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.book>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.book>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.book(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1BookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.book>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.book>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.book>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.book>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1BookIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1BookMonitorMutationKey() {
  return ['api', '/api/v1/book/monitor', 'PUT'] as const
}

export function getPutApiV1BookMonitorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.monitor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.book.monitor.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.book.monitor.put>[0]
      options?: Parameters<typeof client.api.v1.book.monitor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BookMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.book.monitor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1BookMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.monitor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.book.monitor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.book.monitor.put>[0]
            options?: Parameters<typeof client.api.v1.book.monitor.put>[1]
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
    const mutationDefaults = getPutApiV1BookMonitorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1BookEditorMutationKey() {
  return ['api', '/api/v1/book/editor', 'PUT'] as const
}

export function getPutApiV1BookEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.book.editor.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.book.editor.put>[0]
      options?: Parameters<typeof client.api.v1.book.editor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BookEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.book.editor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1BookEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.book.editor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.book.editor.put>[0]
            options?: Parameters<typeof client.api.v1.book.editor.put>[1]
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
    const mutationDefaults = getPutApiV1BookEditorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1BookEditorMutationKey() {
  return ['api', '/api/v1/book/editor', 'DELETE'] as const
}

export function getDeleteApiV1BookEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.book.editor.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.book.editor.delete>[0]
      options?: Parameters<typeof client.api.v1.book.editor.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BookEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.book.editor.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1BookEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.book.editor.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.book.editor.delete>[0]
            options?: Parameters<typeof client.api.v1.book.editor.delete>[1]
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
    const mutationDefaults = getDeleteApiV1BookEditorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1BookfileQueryKey(
  options?: Parameters<typeof client.api.v1.bookfile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bookfile', keyArgs] as const
}

export function getApiV1BookfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.bookfile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookfile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.bookfile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.bookfile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BookfileQueryKey>
  >({
    queryKey: getApiV1BookfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.bookfile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Bookfile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.bookfile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookfile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.bookfile.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1BookfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.bookfile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1BookfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1BookfileIdQueryKey(params: Parameters<typeof client.api.v1.bookfile>[0]) {
  return ['api', '/api/v1/bookfile/{id}', params] as const
}

export function getApiV1BookfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bookfile>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.bookfile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BookfileIdQueryKey>
  >({
    queryKey: getApiV1BookfileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .bookfile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1BookfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.bookfile>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1BookfileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.bookfile>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1BookfileIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1BookfileIdMutationKey() {
  return ['api', '/api/v1/bookfile/{id}', 'PUT'] as const
}

export function getPutApiV1BookfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.bookfile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.bookfile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.bookfile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BookfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bookfile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1BookfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.bookfile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.bookfile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.bookfile>['put']>[1]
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
    const mutationDefaults = getPutApiV1BookfileIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1BookfileIdMutationKey() {
  return ['api', '/api/v1/bookfile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1BookfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.bookfile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.bookfile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.bookfile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BookfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bookfile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1BookfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.bookfile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bookfile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.bookfile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.bookfile>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1BookfileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1BookfileEditorMutationKey() {
  return ['api', '/api/v1/bookfile/editor', 'PUT'] as const
}

export function getPutApiV1BookfileEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookfile.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.bookfile.editor.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bookfile.editor.put>[0]
      options?: Parameters<typeof client.api.v1.bookfile.editor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BookfileEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bookfile.editor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1BookfileEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookfile.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bookfile.editor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bookfile.editor.put>[0]
            options?: Parameters<typeof client.api.v1.bookfile.editor.put>[1]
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
    const mutationDefaults = getPutApiV1BookfileEditorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1BookfileBulkMutationKey() {
  return ['api', '/api/v1/bookfile/bulk', 'DELETE'] as const
}

export function getDeleteApiV1BookfileBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookfile.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bookfile.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bookfile.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.bookfile.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BookfileBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bookfile.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1BookfileBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookfile.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bookfile.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bookfile.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.bookfile.bulk.delete>[1]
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
    const mutationDefaults = getDeleteApiV1BookfileBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1BookLookupQueryKey(
  options?: Parameters<typeof client.api.v1.book.lookup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/book/lookup', keyArgs] as const
}

export function getApiV1BookLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.book.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.lookup.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.book.lookup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.book.lookup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BookLookupQueryKey>
  >({
    queryKey: getApiV1BookLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.book.lookup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1BookLookup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.book.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.book.lookup.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.book.lookup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1BookLookupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.book.lookup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1BookLookupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1BookshelfMutationKey() {
  return ['api', '/api/v1/bookshelf', 'POST'] as const
}

export function getPostApiV1BookshelfMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookshelf.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.bookshelf.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bookshelf.post>[0]
      options?: Parameters<typeof client.api.v1.bookshelf.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BookshelfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bookshelf.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Bookshelf<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bookshelf.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bookshelf.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bookshelf.post>[0]
            options?: Parameters<typeof client.api.v1.bookshelf.post>[1]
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
    const mutationDefaults = getPostApiV1BookshelfMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CalendarQueryKey(
  options?: Parameters<typeof client.api.v1.calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/calendar', keyArgs] as const
}

export function getApiV1CalendarQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.calendar.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.calendar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.calendar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CalendarQueryKey>
  >({
    queryKey: getApiV1CalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Calendar<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.calendar.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CalendarQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.calendar.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CalendarQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1CalendarIdQueryKey(params: Parameters<typeof client.api.v1.calendar>[0]) {
  return ['api', '/api/v1/calendar/{id}', params] as const
}

export function getApiV1CalendarIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.calendar>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.calendar>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CalendarIdQueryKey>
  >({
    queryKey: getApiV1CalendarIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .calendar(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CalendarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.calendar>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CalendarIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.calendar>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CalendarIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getFeedV1CalendarReadarrIcsQueryKey(
  options?: Parameters<(typeof client.feed.v1.calendar)['readarr.ics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/v1/calendar/readarr.ics', keyArgs] as const
}

export function getFeedV1CalendarReadarrIcsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feed.v1.calendar)['readarr.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feed.v1.calendar)['readarr.ics']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.feed.v1.calendar)['readarr.ics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.feed.v1.calendar)['readarr.ics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeedV1CalendarReadarrIcsQueryKey>
  >({
    queryKey: getFeedV1CalendarReadarrIcsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.feed.v1.calendar['readarr.ics'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFeedV1CalendarReadarrIcs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feed.v1.calendar)['readarr.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feed.v1.calendar)['readarr.ics']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.feed.v1.calendar)['readarr.ics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFeedV1CalendarReadarrIcsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.feed.v1.calendar)['readarr.ics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFeedV1CalendarReadarrIcsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1CommandQueryKey() {
  return ['api', '/api/v1/command'] as const
}

export function getApiV1CommandQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.command.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.command.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.command.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.command.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CommandQueryKey>
  >({
    queryKey: getApiV1CommandQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.command.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Command<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.command.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.command.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.command.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CommandQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.command.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CommandQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1CommandMutationKey() {
  return ['api', '/api/v1/command', 'POST'] as const
}

export function getPostApiV1CommandMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.command.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.command.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.command.post>[0]
      options?: Parameters<typeof client.api.v1.command.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.command.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Command<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.command.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.command.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.command.post>[0]
            options?: Parameters<typeof client.api.v1.command.post>[1]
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
    const mutationDefaults = getPostApiV1CommandMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CommandIdQueryKey(params: Parameters<typeof client.api.v1.command>[0]) {
  return ['api', '/api/v1/command/{id}', params] as const
}

export function getApiV1CommandIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.command>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.command>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CommandIdQueryKey>
  >({
    queryKey: getApiV1CommandIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .command(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CommandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.command>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CommandIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.command>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CommandIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiV1CommandIdMutationKey() {
  return ['api', '/api/v1/command/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CommandIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.command>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.command>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.command>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CommandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.command(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1CommandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.command>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.command>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.command>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1CommandIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CustomfilterQueryKey() {
  return ['api', '/api/v1/customfilter'] as const
}

export function getApiV1CustomfilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.customfilter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customfilter.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.customfilter.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.customfilter.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomfilterQueryKey>
  >({
    queryKey: getApiV1CustomfilterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.customfilter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Customfilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.customfilter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customfilter.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customfilter.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CustomfilterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.customfilter.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CustomfilterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1CustomfilterMutationKey() {
  return ['api', '/api/v1/customfilter', 'POST'] as const
}

export function getPostApiV1CustomfilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customfilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.customfilter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.customfilter.post>[0]
      options?: Parameters<typeof client.api.v1.customfilter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomfilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customfilter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Customfilter<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customfilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customfilter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.customfilter.post>[0]
            options?: Parameters<typeof client.api.v1.customfilter.post>[1]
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
    const mutationDefaults = getPostApiV1CustomfilterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CustomfilterIdQueryKey(
  params: Parameters<typeof client.api.v1.customfilter>[0],
) {
  return ['api', '/api/v1/customfilter/{id}', params] as const
}

export function getApiV1CustomfilterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customfilter>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomfilterIdQueryKey>
  >({
    queryKey: getApiV1CustomfilterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .customfilter(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CustomfilterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.customfilter>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CustomfilterIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1CustomfilterIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1CustomfilterIdMutationKey() {
  return ['api', '/api/v1/customfilter/{id}', 'PUT'] as const
}

export function getPutApiV1CustomfilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.customfilter>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.customfilter>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CustomfilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customfilter(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.customfilter>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.customfilter>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['put']>[1]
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
    const mutationDefaults = getPutApiV1CustomfilterIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1CustomfilterIdMutationKey() {
  return ['api', '/api/v1/customfilter/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CustomfilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.customfilter>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.customfilter>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CustomfilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customfilter(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.customfilter>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.customfilter>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1CustomfilterIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CustomformatQueryKey() {
  return ['api', '/api/v1/customformat'] as const
}

export function getApiV1CustomformatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.customformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customformat.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.customformat.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.customformat.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomformatQueryKey>
  >({
    queryKey: getApiV1CustomformatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.customformat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Customformat<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.customformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customformat.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CustomformatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.customformat.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CustomformatQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1CustomformatMutationKey() {
  return ['api', '/api/v1/customformat', 'POST'] as const
}

export function getPostApiV1CustomformatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customformat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.customformat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.customformat.post>[0]
      options?: Parameters<typeof client.api.v1.customformat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomformatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customformat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Customformat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customformat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.customformat.post>[0]
            options?: Parameters<typeof client.api.v1.customformat.post>[1]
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
    const mutationDefaults = getPostApiV1CustomformatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CustomformatIdQueryKey(
  params: Parameters<typeof client.api.v1.customformat>[0],
) {
  return ['api', '/api/v1/customformat/{id}', params] as const
}

export function getApiV1CustomformatIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.customformat>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.customformat>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomformatIdQueryKey>
  >({
    queryKey: getApiV1CustomformatIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .customformat(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CustomformatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.customformat>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CustomformatIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.customformat>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1CustomformatIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1CustomformatIdMutationKey() {
  return ['api', '/api/v1/customformat/{id}', 'PUT'] as const
}

export function getPutApiV1CustomformatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.customformat>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.customformat>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customformat>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CustomformatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customformat(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.customformat>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.customformat>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customformat>['put']>[1]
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
    const mutationDefaults = getPutApiV1CustomformatIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1CustomformatIdMutationKey() {
  return ['api', '/api/v1/customformat/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CustomformatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.customformat>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.customformat>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customformat>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CustomformatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customformat(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.customformat>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.customformat>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customformat>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1CustomformatIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CustomformatSchemaQueryKey() {
  return ['api', '/api/v1/customformat/schema'] as const
}

export function getApiV1CustomformatSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.customformat.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CustomformatSchemaQueryKey>
  >({
    queryKey: getApiV1CustomformatSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.customformat.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CustomformatSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CustomformatSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.customformat.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CustomformatSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1WantedCutoffQueryKey(
  options?: Parameters<typeof client.api.v1.wanted.cutoff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/wanted/cutoff', keyArgs] as const
}

export function getApiV1WantedCutoffQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.wanted.cutoff.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WantedCutoffQueryKey>
  >({
    queryKey: getApiV1WantedCutoffQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.wanted.cutoff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WantedCutoff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WantedCutoffQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.wanted.cutoff.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1WantedCutoffQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1WantedCutoffIdQueryKey(
  params: Parameters<typeof client.api.v1.wanted.cutoff>[0],
) {
  return ['api', '/api/v1/wanted/cutoff/{id}', params] as const
}

export function getApiV1WantedCutoffIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.wanted.cutoff>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WantedCutoffIdQueryKey>
  >({
    queryKey: getApiV1WantedCutoffIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.wanted
        .cutoff(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WantedCutoffId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.wanted.cutoff>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WantedCutoffIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1WantedCutoffIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DelayprofileQueryKey() {
  return ['api', '/api/v1/delayprofile'] as const
}

export function getApiV1DelayprofileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.delayprofile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DelayprofileQueryKey>
  >({
    queryKey: getApiV1DelayprofileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.delayprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Delayprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DelayprofileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.delayprofile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DelayprofileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DelayprofileMutationKey() {
  return ['api', '/api/v1/delayprofile', 'POST'] as const
}

export function getPostApiV1DelayprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.delayprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.delayprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.delayprofile.post>[0]
      options?: Parameters<typeof client.api.v1.delayprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DelayprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.delayprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Delayprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.delayprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.delayprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.delayprofile.post>[0]
            options?: Parameters<typeof client.api.v1.delayprofile.post>[1]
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
    const mutationDefaults = getPostApiV1DelayprofileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DelayprofileIdQueryKey(
  params: Parameters<typeof client.api.v1.delayprofile>[0],
) {
  return ['api', '/api/v1/delayprofile/{id}', params] as const
}

export function getApiV1DelayprofileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.delayprofile>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DelayprofileIdQueryKey>
  >({
    queryKey: getApiV1DelayprofileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .delayprofile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DelayprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.delayprofile>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DelayprofileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DelayprofileIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1DelayprofileIdMutationKey() {
  return ['api', '/api/v1/delayprofile/{id}', 'PUT'] as const
}

export function getPutApiV1DelayprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.delayprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.delayprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DelayprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.delayprofile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.delayprofile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.delayprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['put']>[1]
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
    const mutationDefaults = getPutApiV1DelayprofileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DelayprofileIdMutationKey() {
  return ['api', '/api/v1/delayprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1DelayprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.delayprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DelayprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.delayprofile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.delayprofile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1DelayprofileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1DelayprofileReorderIdMutationKey() {
  return ['api', '/api/v1/delayprofile/reorder/{id}', 'PUT'] as const
}

export function getPutApiV1DelayprofileReorderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.delayprofile.reorder>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DelayprofileReorderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.delayprofile.reorder(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DelayprofileReorderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.delayprofile.reorder>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>[1]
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
    const mutationDefaults = getPutApiV1DelayprofileReorderIdMutationOptions<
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

export function getApiV1ConfigDevelopmentQueryKey() {
  return ['api', '/api/v1/config/development'] as const
}

export function getApiV1ConfigDevelopmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.development.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.development.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.config.development.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.config.development.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigDevelopmentQueryKey>
  >({
    queryKey: getApiV1ConfigDevelopmentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.development.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigDevelopment<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.development.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.development.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.development.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigDevelopmentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.development.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigDevelopmentQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigDevelopmentIdQueryKey(
  params: Parameters<typeof client.api.v1.config.development>[0],
) {
  return ['api', '/api/v1/config/development/{id}', params] as const
}

export function getApiV1ConfigDevelopmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.config.development>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.config.development>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigDevelopmentIdQueryKey>
  >({
    queryKey: getApiV1ConfigDevelopmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config
        .development(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigDevelopmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.config.development>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigDevelopmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.development>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ConfigDevelopmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ConfigDevelopmentIdMutationKey() {
  return ['api', '/api/v1/config/development/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigDevelopmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.config.development>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.development>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.development>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigDevelopmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.development(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ConfigDevelopmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.config.development>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.development>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.development>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.development>['put']>[1]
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
    const mutationDefaults = getPutApiV1ConfigDevelopmentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DiskspaceQueryKey() {
  return ['api', '/api/v1/diskspace'] as const
}

export function getApiV1DiskspaceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.diskspace.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DiskspaceQueryKey>
  >({
    queryKey: getApiV1DiskspaceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.diskspace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Diskspace<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DiskspaceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.diskspace.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DiskspaceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DownloadclientQueryKey() {
  return ['api', '/api/v1/downloadclient'] as const
}

export function getApiV1DownloadclientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.downloadclient.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DownloadclientQueryKey>
  >({
    queryKey: getApiV1DownloadclientQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.downloadclient.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Downloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DownloadclientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.downloadclient.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DownloadclientQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DownloadclientMutationKey() {
  return ['api', '/api/v1/downloadclient', 'POST'] as const
}

export function getPostApiV1DownloadclientMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.downloadclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.downloadclient.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.downloadclient.post>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadclientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Downloadclient<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.downloadclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.downloadclient.post>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.post>[1]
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
    const mutationDefaults = getPostApiV1DownloadclientMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DownloadclientIdQueryKey(
  params: Parameters<typeof client.api.v1.downloadclient>[0],
) {
  return ['api', '/api/v1/downloadclient/{id}', params] as const
}

export function getApiV1DownloadclientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.downloadclient>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DownloadclientIdQueryKey>
  >({
    queryKey: getApiV1DownloadclientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .downloadclient(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.downloadclient>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DownloadclientIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DownloadclientIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1DownloadclientIdMutationKey() {
  return ['api', '/api/v1/downloadclient/{id}', 'PUT'] as const
}

export function getPutApiV1DownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.downloadclient>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.downloadclient>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.downloadclient>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.downloadclient>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['put']>[1]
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
    const mutationDefaults = getPutApiV1DownloadclientIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DownloadclientIdMutationKey() {
  return ['api', '/api/v1/downloadclient/{id}', 'DELETE'] as const
}

export function getDeleteApiV1DownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.downloadclient>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.downloadclient>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1DownloadclientIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1DownloadclientBulkMutationKey() {
  return ['api', '/api/v1/downloadclient/bulk', 'PUT'] as const
}

export function getPutApiV1DownloadclientBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.downloadclient.bulk.put>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DownloadclientBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.downloadclient.bulk.put>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.bulk.put>[1]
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
    const mutationDefaults = getPutApiV1DownloadclientBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DownloadclientBulkMutationKey() {
  return ['api', '/api/v1/downloadclient/bulk', 'DELETE'] as const
}

export function getDeleteApiV1DownloadclientBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.downloadclient.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DownloadclientBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.downloadclient.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.bulk.delete>[1]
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
    const mutationDefaults = getDeleteApiV1DownloadclientBulkMutationOptions<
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

export function getApiV1DownloadclientSchemaQueryKey() {
  return ['api', '/api/v1/downloadclient/schema'] as const
}

export function getApiV1DownloadclientSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.downloadclient.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DownloadclientSchemaQueryKey>
  >({
    queryKey: getApiV1DownloadclientSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.downloadclient.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DownloadclientSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DownloadclientSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.downloadclient.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DownloadclientSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DownloadclientTestMutationKey() {
  return ['api', '/api/v1/downloadclient/test', 'POST'] as const
}

export function getPostApiV1DownloadclientTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadclient.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.downloadclient.test.post>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadclientTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DownloadclientTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.downloadclient.test.post>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.test.post>[1]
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
    const mutationDefaults = getPostApiV1DownloadclientTestMutationOptions<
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

export function getPostApiV1DownloadclientTestallMutationKey() {
  return ['api', '/api/v1/downloadclient/testall', 'POST'] as const
}

export function getPostApiV1DownloadclientTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadclient.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.downloadclient.testall.post>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadclientTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DownloadclientTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.downloadclient.testall.post>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.testall.post>[1]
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
    const mutationDefaults = getPostApiV1DownloadclientTestallMutationOptions<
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

export function getPostApiV1DownloadclientActionNameMutationKey() {
  return ['api', '/api/v1/downloadclient/action/{name}', 'POST'] as const
}

export function getPostApiV1DownloadclientActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.downloadclient.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.downloadclient.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.downloadclient.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadclientActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DownloadclientActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.downloadclient.action>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.downloadclient.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.downloadclient.action>['post']>[1]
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
    const mutationDefaults = getPostApiV1DownloadclientActionNameMutationOptions<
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

export function getApiV1ConfigDownloadclientQueryKey() {
  return ['api', '/api/v1/config/downloadclient'] as const
}

export function getApiV1ConfigDownloadclientQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.config.downloadclient.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigDownloadclientQueryKey>
  >({
    queryKey: getApiV1ConfigDownloadclientQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.downloadclient.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigDownloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigDownloadclientQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.downloadclient.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigDownloadclientQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigDownloadclientIdQueryKey(
  params: Parameters<typeof client.api.v1.config.downloadclient>[0],
) {
  return ['api', '/api/v1/config/downloadclient/{id}', params] as const
}

export function getApiV1ConfigDownloadclientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.config.downloadclient>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigDownloadclientIdQueryKey>
  >({
    queryKey: getApiV1ConfigDownloadclientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config
        .downloadclient(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigDownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.config.downloadclient>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigDownloadclientIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ConfigDownloadclientIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ConfigDownloadclientIdMutationKey() {
  return ['api', '/api/v1/config/downloadclient/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigDownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.config.downloadclient>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigDownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.downloadclient(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ConfigDownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.config.downloadclient>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['put']>[1]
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
    const mutationDefaults = getPutApiV1ConfigDownloadclientIdMutationOptions<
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

export function getApiV1EditionQueryKey(options?: Parameters<typeof client.api.v1.edition.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/edition', keyArgs] as const
}

export function getApiV1EditionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.edition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.edition.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.edition.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.edition.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EditionQueryKey>
  >({
    queryKey: getApiV1EditionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.edition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Edition<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.edition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.edition.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.edition.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1EditionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.edition.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1EditionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1FilesystemQueryKey(
  options?: Parameters<typeof client.api.v1.filesystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/filesystem', keyArgs] as const
}

export function getApiV1FilesystemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.filesystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filesystem.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.filesystem.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.filesystem.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FilesystemQueryKey>
  >({
    queryKey: getApiV1FilesystemQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.filesystem.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Filesystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.filesystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filesystem.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.filesystem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1FilesystemQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.filesystem.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1FilesystemQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1FilesystemTypeQueryKey(
  options?: Parameters<typeof client.api.v1.filesystem.type.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/filesystem/type', keyArgs] as const
}

export function getApiV1FilesystemTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.filesystem.type.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FilesystemTypeQueryKey>
  >({
    queryKey: getApiV1FilesystemTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.filesystem.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1FilesystemType<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1FilesystemTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.filesystem.type.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1FilesystemTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1FilesystemMediafilesQueryKey(
  options?: Parameters<typeof client.api.v1.filesystem.mediafiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/filesystem/mediafiles', keyArgs] as const
}

export function getApiV1FilesystemMediafilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.filesystem.mediafiles.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FilesystemMediafilesQueryKey>
  >({
    queryKey: getApiV1FilesystemMediafilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.filesystem.mediafiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1FilesystemMediafiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1FilesystemMediafilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.filesystem.mediafiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1FilesystemMediafilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1HealthQueryKey() {
  return ['api', '/api/v1/health'] as const
}

export function getApiV1HealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1HealthQueryKey>
  >({
    queryKey: getApiV1HealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Health<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1HealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1HealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1HistoryQueryKey(options?: Parameters<typeof client.api.v1.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history', keyArgs] as const
}

export function getApiV1HistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1HistoryQueryKey>
  >({
    queryKey: getApiV1HistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1History<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1HistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.history.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1HistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1HistorySinceQueryKey(
  options?: Parameters<typeof client.api.v1.history.since.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history/since', keyArgs] as const
}

export function getApiV1HistorySinceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.history.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.since.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.history.since.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.history.since.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1HistorySinceQueryKey>
  >({
    queryKey: getApiV1HistorySinceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.history.since.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1HistorySince<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.history.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.since.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.history.since.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1HistorySinceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.history.since.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1HistorySinceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1HistoryAuthorQueryKey(
  options?: Parameters<typeof client.api.v1.history.author.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history/author', keyArgs] as const
}

export function getApiV1HistoryAuthorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.history.author.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.author.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.history.author.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.history.author.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1HistoryAuthorQueryKey>
  >({
    queryKey: getApiV1HistoryAuthorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.history.author.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1HistoryAuthor<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.history.author.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.author.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.history.author.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1HistoryAuthorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.history.author.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1HistoryAuthorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1HistoryFailedIdMutationKey() {
  return ['api', '/api/v1/history/failed/{id}', 'POST'] as const
}

export function getPostApiV1HistoryFailedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history.failed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.history.failed>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.history.failed>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.history.failed>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.history.failed>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1HistoryFailedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.history.failed(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1HistoryFailedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history.failed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.history.failed>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.history.failed>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.history.failed>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.history.failed>['post']>[1]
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
    const mutationDefaults = getPostApiV1HistoryFailedIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ConfigHostQueryKey() {
  return ['api', '/api/v1/config/host'] as const
}

export function getApiV1ConfigHostQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.host.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.host.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.config.host.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.host.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigHostQueryKey>
  >({
    queryKey: getApiV1ConfigHostQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.host.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigHost<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.host.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.host.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.host.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigHostQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.host.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigHostQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigHostIdQueryKey(
  params: Parameters<typeof client.api.v1.config.host>[0],
) {
  return ['api', '/api/v1/config/host/{id}', params] as const
}

export function getApiV1ConfigHostIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.config.host>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.config.host>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigHostIdQueryKey>
  >({
    queryKey: getApiV1ConfigHostIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config
        .host(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigHostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.config.host>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigHostIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.host>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigHostIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1ConfigHostIdMutationKey() {
  return ['api', '/api/v1/config/host/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigHostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.config.host>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.host>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.host>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigHostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.host(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ConfigHostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.config.host>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.host>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.host>['put']>[1]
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
    const mutationDefaults = getPutApiV1ConfigHostIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ImportlistQueryKey() {
  return ['api', '/api/v1/importlist'] as const
}

export function getApiV1ImportlistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.importlist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.importlist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ImportlistQueryKey>
  >({
    queryKey: getApiV1ImportlistQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.importlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Importlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ImportlistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.importlist.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ImportlistQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ImportlistMutationKey() {
  return ['api', '/api/v1/importlist', 'POST'] as const
}

export function getPostApiV1ImportlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.importlist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlist.post>[0]
      options?: Parameters<typeof client.api.v1.importlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Importlist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlist.post>[0]
            options?: Parameters<typeof client.api.v1.importlist.post>[1]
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
    const mutationDefaults = getPostApiV1ImportlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ImportlistIdQueryKey(
  params: Parameters<typeof client.api.v1.importlist>[0],
) {
  return ['api', '/api/v1/importlist/{id}', params] as const
}

export function getApiV1ImportlistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.importlist>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.importlist>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ImportlistIdQueryKey>
  >({
    queryKey: getApiV1ImportlistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .importlist(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ImportlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.importlist>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ImportlistIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.importlist>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ImportlistIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1ImportlistIdMutationKey() {
  return ['api', '/api/v1/importlist/{id}', 'PUT'] as const
}

export function getPutApiV1ImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.importlist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.importlist>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlist>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.importlist>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.importlist>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlist>['put']>[1]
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
    const mutationDefaults = getPutApiV1ImportlistIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ImportlistIdMutationKey() {
  return ['api', '/api/v1/importlist/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.importlist>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.importlist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.importlist>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.importlist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlist>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1ImportlistIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1ImportlistBulkMutationKey() {
  return ['api', '/api/v1/importlist/bulk', 'PUT'] as const
}

export function getPutApiV1ImportlistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlist.bulk.put>[0]
      options?: Parameters<typeof client.api.v1.importlist.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ImportlistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlist.bulk.put>[0]
            options?: Parameters<typeof client.api.v1.importlist.bulk.put>[1]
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
    const mutationDefaults = getPutApiV1ImportlistBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ImportlistBulkMutationKey() {
  return ['api', '/api/v1/importlist/bulk', 'DELETE'] as const
}

export function getDeleteApiV1ImportlistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.importlist.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ImportlistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlist.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.importlist.bulk.delete>[1]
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
    const mutationDefaults = getDeleteApiV1ImportlistBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ImportlistSchemaQueryKey() {
  return ['api', '/api/v1/importlist/schema'] as const
}

export function getApiV1ImportlistSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.importlist.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ImportlistSchemaQueryKey>
  >({
    queryKey: getApiV1ImportlistSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.importlist.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ImportlistSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ImportlistSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.importlist.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ImportlistSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ImportlistTestMutationKey() {
  return ['api', '/api/v1/importlist/test', 'POST'] as const
}

export function getPostApiV1ImportlistTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlist.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlist.test.post>[0]
      options?: Parameters<typeof client.api.v1.importlist.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ImportlistTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlist.test.post>[0]
            options?: Parameters<typeof client.api.v1.importlist.test.post>[1]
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
    const mutationDefaults = getPostApiV1ImportlistTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ImportlistTestallMutationKey() {
  return ['api', '/api/v1/importlist/testall', 'POST'] as const
}

export function getPostApiV1ImportlistTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlist.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlist.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.importlist.testall.post>[0]
      options?: Parameters<typeof client.api.v1.importlist.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ImportlistTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlist.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.importlist.testall.post>[0]
            options?: Parameters<typeof client.api.v1.importlist.testall.post>[1]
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
    const mutationDefaults = getPostApiV1ImportlistTestallMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ImportlistActionNameMutationKey() {
  return ['api', '/api/v1/importlist/action/{name}', 'POST'] as const
}

export function getPostApiV1ImportlistActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.importlist.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.importlist.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlist.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ImportlistActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.importlist.action>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.importlist.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlist.action>['post']>[1]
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
    const mutationDefaults = getPostApiV1ImportlistActionNameMutationOptions<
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

export function getApiV1ImportlistexclusionQueryKey() {
  return ['api', '/api/v1/importlistexclusion'] as const
}

export function getApiV1ImportlistexclusionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.importlistexclusion.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ImportlistexclusionQueryKey>
  >({
    queryKey: getApiV1ImportlistexclusionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.importlistexclusion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Importlistexclusion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ImportlistexclusionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.importlistexclusion.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ImportlistexclusionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ImportlistexclusionMutationKey() {
  return ['api', '/api/v1/importlistexclusion', 'POST'] as const
}

export function getPostApiV1ImportlistexclusionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlistexclusion.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlistexclusion.post>[0]
      options?: Parameters<typeof client.api.v1.importlistexclusion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistexclusionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlistexclusion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Importlistexclusion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlistexclusion.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlistexclusion.post>[0]
            options?: Parameters<typeof client.api.v1.importlistexclusion.post>[1]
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
    const mutationDefaults = getPostApiV1ImportlistexclusionMutationOptions<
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

export function getApiV1ImportlistexclusionIdQueryKey(
  params: Parameters<typeof client.api.v1.importlistexclusion>[0],
) {
  return ['api', '/api/v1/importlistexclusion/{id}', params] as const
}

export function getApiV1ImportlistexclusionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.importlistexclusion>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ImportlistexclusionIdQueryKey>
  >({
    queryKey: getApiV1ImportlistexclusionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .importlistexclusion(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ImportlistexclusionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.importlistexclusion>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ImportlistexclusionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ImportlistexclusionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ImportlistexclusionIdMutationKey() {
  return ['api', '/api/v1/importlistexclusion/{id}', 'PUT'] as const
}

export function getPutApiV1ImportlistexclusionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.importlistexclusion>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ImportlistexclusionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlistexclusion(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.importlistexclusion>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['put']>[1]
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
    const mutationDefaults = getPutApiV1ImportlistexclusionIdMutationOptions<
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

export function getDeleteApiV1ImportlistexclusionIdMutationKey() {
  return ['api', '/api/v1/importlistexclusion/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ImportlistexclusionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.importlistexclusion>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ImportlistexclusionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlistexclusion(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.importlistexclusion>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1ImportlistexclusionIdMutationOptions<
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

export function getApiV1IndexerQueryKey() {
  return ['api', '/api/v1/indexer'] as const
}

export function getApiV1IndexerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.indexer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.indexer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1IndexerQueryKey>
  >({
    queryKey: getApiV1IndexerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.indexer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Indexer<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.indexer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.indexer.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1IndexerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.indexer.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1IndexerQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1IndexerMutationKey() {
  return ['api', '/api/v1/indexer', 'POST'] as const
}

export function getPostApiV1IndexerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.indexer.post>[0]
      options?: Parameters<typeof client.api.v1.indexer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IndexerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Indexer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.indexer.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.indexer.post>[0]
            options?: Parameters<typeof client.api.v1.indexer.post>[1]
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
    const mutationDefaults = getPostApiV1IndexerMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1IndexerIdQueryKey(params: Parameters<typeof client.api.v1.indexer>[0]) {
  return ['api', '/api/v1/indexer/{id}', params] as const
}

export function getApiV1IndexerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.indexer>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.indexer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1IndexerIdQueryKey>
  >({
    queryKey: getApiV1IndexerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .indexer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1IndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.indexer>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1IndexerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.indexer>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1IndexerIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1IndexerIdMutationKey() {
  return ['api', '/api/v1/indexer/{id}', 'PUT'] as const
}

export function getPutApiV1IndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.indexer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.indexer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.indexer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1IndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.indexer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.indexer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.indexer>['put']>[1]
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
    const mutationDefaults = getPutApiV1IndexerIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1IndexerIdMutationKey() {
  return ['api', '/api/v1/indexer/{id}', 'DELETE'] as const
}

export function getDeleteApiV1IndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.indexer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.indexer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.indexer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1IndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.indexer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.indexer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.indexer>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1IndexerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1IndexerBulkMutationKey() {
  return ['api', '/api/v1/indexer/bulk', 'PUT'] as const
}

export function getPutApiV1IndexerBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.indexer.bulk.put>[0]
      options?: Parameters<typeof client.api.v1.indexer.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1IndexerBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.indexer.bulk.put>[0]
            options?: Parameters<typeof client.api.v1.indexer.bulk.put>[1]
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
    const mutationDefaults = getPutApiV1IndexerBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1IndexerBulkMutationKey() {
  return ['api', '/api/v1/indexer/bulk', 'DELETE'] as const
}

export function getDeleteApiV1IndexerBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.indexer.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.indexer.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1IndexerBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.indexer.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.indexer.bulk.delete>[1]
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
    const mutationDefaults = getDeleteApiV1IndexerBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1IndexerSchemaQueryKey() {
  return ['api', '/api/v1/indexer/schema'] as const
}

export function getApiV1IndexerSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.indexer.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1IndexerSchemaQueryKey>
  >({
    queryKey: getApiV1IndexerSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.indexer.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1IndexerSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1IndexerSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.indexer.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1IndexerSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1IndexerTestMutationKey() {
  return ['api', '/api/v1/indexer/test', 'POST'] as const
}

export function getPostApiV1IndexerTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.indexer.test.post>[0]
      options?: Parameters<typeof client.api.v1.indexer.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IndexerTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1IndexerTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.indexer.test.post>[0]
            options?: Parameters<typeof client.api.v1.indexer.test.post>[1]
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
    const mutationDefaults = getPostApiV1IndexerTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1IndexerTestallMutationKey() {
  return ['api', '/api/v1/indexer/testall', 'POST'] as const
}

export function getPostApiV1IndexerTestallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.indexer.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.indexer.testall.post>[0]
      options?: Parameters<typeof client.api.v1.indexer.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IndexerTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1IndexerTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.indexer.testall.post>[0]
            options?: Parameters<typeof client.api.v1.indexer.testall.post>[1]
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
    const mutationDefaults = getPostApiV1IndexerTestallMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1IndexerActionNameMutationKey() {
  return ['api', '/api/v1/indexer/action/{name}', 'POST'] as const
}

export function getPostApiV1IndexerActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.indexer.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.indexer.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.indexer.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IndexerActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1IndexerActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.indexer.action>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.indexer.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.indexer.action>['post']>[1]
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
    const mutationDefaults = getPostApiV1IndexerActionNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ConfigIndexerQueryKey() {
  return ['api', '/api/v1/config/indexer'] as const
}

export function getApiV1ConfigIndexerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.config.indexer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigIndexerQueryKey>
  >({
    queryKey: getApiV1ConfigIndexerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.indexer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigIndexer<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigIndexerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.indexer.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigIndexerQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigIndexerIdQueryKey(
  params: Parameters<typeof client.api.v1.config.indexer>[0],
) {
  return ['api', '/api/v1/config/indexer/{id}', params] as const
}

export function getApiV1ConfigIndexerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.config.indexer>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.config.indexer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigIndexerIdQueryKey>
  >({
    queryKey: getApiV1ConfigIndexerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config
        .indexer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigIndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.config.indexer>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigIndexerIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.indexer>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ConfigIndexerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ConfigIndexerIdMutationKey() {
  return ['api', '/api/v1/config/indexer/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigIndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.config.indexer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.indexer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.indexer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigIndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.indexer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ConfigIndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.config.indexer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.indexer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.indexer>['put']>[1]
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
    const mutationDefaults = getPutApiV1ConfigIndexerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1IndexerflagQueryKey() {
  return ['api', '/api/v1/indexerflag'] as const
}

export function getApiV1IndexerflagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.indexerflag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1IndexerflagQueryKey>
  >({
    queryKey: getApiV1IndexerflagQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.indexerflag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Indexerflag<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1IndexerflagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.indexerflag.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1IndexerflagQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LanguageQueryKey() {
  return ['api', '/api/v1/language'] as const
}

export function getApiV1LanguageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.language.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.language.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.language.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LanguageQueryKey>
  >({
    queryKey: getApiV1LanguageQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.language.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Language<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.language.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.language.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.language.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LanguageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LanguageIdQueryKey(params: Parameters<typeof client.api.v1.language>[0]) {
  return ['api', '/api/v1/language/{id}', params] as const
}

export function getApiV1LanguageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.language>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.language>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LanguageIdQueryKey>
  >({
    queryKey: getApiV1LanguageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .language(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1LanguageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.language>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LanguageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.language>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LanguageIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LocalizationQueryKey() {
  return ['api', '/api/v1/localization'] as const
}

export function getApiV1LocalizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.localization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.localization.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.localization.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.localization.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LocalizationQueryKey>
  >({
    queryKey: getApiV1LocalizationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.localization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Localization<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.localization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.localization.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.localization.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LocalizationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.localization.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LocalizationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LogQueryKey(options?: Parameters<typeof client.api.v1.log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/log', keyArgs] as const
}

export function getApiV1LogQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.log.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LogQueryKey>
  >({
    queryKey: getApiV1LogQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Log<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LogQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.log.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LogQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LogFileQueryKey() {
  return ['api', '/api/v1/log/file'] as const
}

export function getApiV1LogFileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.log.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.file.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.log.file.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.log.file.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LogFileQueryKey>
  >({
    queryKey: getApiV1LogFileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.log.file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1LogFile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.log.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.file.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.log.file.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LogFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.log.file.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LogFileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LogFileFilenameQueryKey(
  params: Parameters<typeof client.api.v1.log.file>[0],
) {
  return ['api', '/api/v1/log/file/{filename}', params] as const
}

export function getApiV1LogFileFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.log.file>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.log.file>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LogFileFilenameQueryKey>
  >({
    queryKey: getApiV1LogFileFilenameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.log
        .file(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1LogFileFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.log.file>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LogFileFilenameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.log.file>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1LogFileFilenameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ManualimportQueryKey(
  options?: Parameters<typeof client.api.v1.manualimport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/manualimport', keyArgs] as const
}

export function getApiV1ManualimportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.manualimport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manualimport.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.manualimport.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.manualimport.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ManualimportQueryKey>
  >({
    queryKey: getApiV1ManualimportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.manualimport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Manualimport<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.manualimport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manualimport.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.manualimport.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ManualimportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.manualimport.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ManualimportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ManualimportMutationKey() {
  return ['api', '/api/v1/manualimport', 'POST'] as const
}

export function getPostApiV1ManualimportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manualimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.manualimport.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.manualimport.post>[0]
      options?: Parameters<typeof client.api.v1.manualimport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ManualimportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.manualimport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Manualimport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manualimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.manualimport.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.manualimport.post>[0]
            options?: Parameters<typeof client.api.v1.manualimport.post>[1]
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
    const mutationDefaults = getPostApiV1ManualimportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1MediacoverAuthorAuthorIdFilenameQueryKey(
  params: Parameters<typeof client.api.v1.mediacover.author>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.mediacover.author>>[0],
) {
  return ['api', '/api/v1/mediacover/author/{authorId}/{filename}', params, params2] as const
}

export function getApiV1MediacoverAuthorAuthorIdFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.author>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.author>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.mediacover.author>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.mediacover.author>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.mediacover.author>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.author>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MediacoverAuthorAuthorIdFilenameQueryKey>
  >({
    queryKey: getApiV1MediacoverAuthorAuthorIdFilenameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.mediacover
        .author(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MediacoverAuthorAuthorIdFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.author>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.author>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.mediacover.author>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.mediacover.author>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.author>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MediacoverAuthorAuthorIdFilenameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.mediacover.author>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1MediacoverAuthorAuthorIdFilenameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1MediacoverBookBookIdFilenameQueryKey(
  params: Parameters<typeof client.api.v1.mediacover.book>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.mediacover.book>>[0],
) {
  return ['api', '/api/v1/mediacover/book/{bookId}/{filename}', params, params2] as const
}

export function getApiV1MediacoverBookBookIdFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.book>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.book>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.mediacover.book>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.mediacover.book>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.mediacover.book>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.book>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MediacoverBookBookIdFilenameQueryKey>
  >({
    queryKey: getApiV1MediacoverBookBookIdFilenameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.mediacover
        .book(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MediacoverBookBookIdFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.book>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.book>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.mediacover.book>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.mediacover.book>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.book>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MediacoverBookBookIdFilenameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.mediacover.book>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1MediacoverBookBookIdFilenameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ConfigMediamanagementQueryKey() {
  return ['api', '/api/v1/config/mediamanagement'] as const
}

export function getApiV1ConfigMediamanagementQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.config.mediamanagement.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigMediamanagementQueryKey>
  >({
    queryKey: getApiV1ConfigMediamanagementQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.mediamanagement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigMediamanagement<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigMediamanagementQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.mediamanagement.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigMediamanagementQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigMediamanagementIdQueryKey(
  params: Parameters<typeof client.api.v1.config.mediamanagement>[0],
) {
  return ['api', '/api/v1/config/mediamanagement/{id}', params] as const
}

export function getApiV1ConfigMediamanagementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.config.mediamanagement>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigMediamanagementIdQueryKey>
  >({
    queryKey: getApiV1ConfigMediamanagementIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config
        .mediamanagement(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigMediamanagementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.config.mediamanagement>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigMediamanagementIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ConfigMediamanagementIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ConfigMediamanagementIdMutationKey() {
  return ['api', '/api/v1/config/mediamanagement/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigMediamanagementIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.config.mediamanagement>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigMediamanagementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.mediamanagement(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ConfigMediamanagementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.config.mediamanagement>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>[1]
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
    const mutationDefaults = getPutApiV1ConfigMediamanagementIdMutationOptions<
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

export function getApiV1MetadataQueryKey() {
  return ['api', '/api/v1/metadata'] as const
}

export function getApiV1MetadataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.metadata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.metadata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetadataQueryKey>
  >({
    queryKey: getApiV1MetadataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Metadata<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.metadata.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metadata.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1MetadataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1MetadataMutationKey() {
  return ['api', '/api/v1/metadata', 'POST'] as const
}

export function getPostApiV1MetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.metadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.metadata.post>[0]
      options?: Parameters<typeof client.api.v1.metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Metadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.metadata.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.metadata.post>[0]
            options?: Parameters<typeof client.api.v1.metadata.post>[1]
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
    const mutationDefaults = getPostApiV1MetadataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1MetadataIdQueryKey(params: Parameters<typeof client.api.v1.metadata>[0]) {
  return ['api', '/api/v1/metadata/{id}', params] as const
}

export function getApiV1MetadataIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.metadata>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.metadata>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetadataIdQueryKey>
  >({
    queryKey: getApiV1MetadataIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .metadata(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MetadataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.metadata>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MetadataIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.metadata>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1MetadataIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1MetadataIdMutationKey() {
  return ['api', '/api/v1/metadata/{id}', 'PUT'] as const
}

export function getPutApiV1MetadataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.metadata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.metadata>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadata>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1MetadataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.metadata>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.metadata>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadata>['put']>[1]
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
    const mutationDefaults = getPutApiV1MetadataIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1MetadataIdMutationKey() {
  return ['api', '/api/v1/metadata/{id}', 'DELETE'] as const
}

export function getDeleteApiV1MetadataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.metadata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.metadata>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadata>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1MetadataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.metadata>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.metadata>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadata>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1MetadataIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1MetadataSchemaQueryKey() {
  return ['api', '/api/v1/metadata/schema'] as const
}

export function getApiV1MetadataSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.metadata.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetadataSchemaQueryKey>
  >({
    queryKey: getApiV1MetadataSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.metadata.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MetadataSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MetadataSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metadata.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1MetadataSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1MetadataTestMutationKey() {
  return ['api', '/api/v1/metadata/test', 'POST'] as const
}

export function getPostApiV1MetadataTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.metadata.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.metadata.test.post>[0]
      options?: Parameters<typeof client.api.v1.metadata.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1MetadataTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadata.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.metadata.test.post>[0]
            options?: Parameters<typeof client.api.v1.metadata.test.post>[1]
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
    const mutationDefaults = getPostApiV1MetadataTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1MetadataTestallMutationKey() {
  return ['api', '/api/v1/metadata/testall', 'POST'] as const
}

export function getPostApiV1MetadataTestallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.metadata.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.metadata.testall.post>[0]
      options?: Parameters<typeof client.api.v1.metadata.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1MetadataTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadata.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.metadata.testall.post>[0]
            options?: Parameters<typeof client.api.v1.metadata.testall.post>[1]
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
    const mutationDefaults = getPostApiV1MetadataTestallMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1MetadataActionNameMutationKey() {
  return ['api', '/api/v1/metadata/action/{name}', 'POST'] as const
}

export function getPostApiV1MetadataActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.metadata.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.metadata.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadata.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1MetadataActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.metadata.action>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.metadata.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadata.action>['post']>[1]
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
    const mutationDefaults = getPostApiV1MetadataActionNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1MetadataprofileQueryKey() {
  return ['api', '/api/v1/metadataprofile'] as const
}

export function getApiV1MetadataprofileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.metadataprofile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetadataprofileQueryKey>
  >({
    queryKey: getApiV1MetadataprofileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.metadataprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Metadataprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MetadataprofileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metadataprofile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1MetadataprofileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1MetadataprofileMutationKey() {
  return ['api', '/api/v1/metadataprofile', 'POST'] as const
}

export function getPostApiV1MetadataprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadataprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.metadataprofile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.metadataprofile.post>[0]
      options?: Parameters<typeof client.api.v1.metadataprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadataprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Metadataprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadataprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadataprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.metadataprofile.post>[0]
            options?: Parameters<typeof client.api.v1.metadataprofile.post>[1]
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
    const mutationDefaults = getPostApiV1MetadataprofileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1MetadataprofileIdQueryKey(
  params: Parameters<typeof client.api.v1.metadataprofile>[0],
) {
  return ['api', '/api/v1/metadataprofile/{id}', params] as const
}

export function getApiV1MetadataprofileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.metadataprofile>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetadataprofileIdQueryKey>
  >({
    queryKey: getApiV1MetadataprofileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .metadataprofile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MetadataprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.metadataprofile>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MetadataprofileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1MetadataprofileIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1MetadataprofileIdMutationKey() {
  return ['api', '/api/v1/metadataprofile/{id}', 'PUT'] as const
}

export function getPutApiV1MetadataprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.metadataprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1MetadataprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadataprofile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1MetadataprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.metadataprofile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['put']>[1]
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
    const mutationDefaults = getPutApiV1MetadataprofileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1MetadataprofileIdMutationKey() {
  return ['api', '/api/v1/metadataprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1MetadataprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.metadataprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1MetadataprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadataprofile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1MetadataprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.metadataprofile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1MetadataprofileIdMutationOptions<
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

export function getApiV1MetadataprofileSchemaQueryKey() {
  return ['api', '/api/v1/metadataprofile/schema'] as const
}

export function getApiV1MetadataprofileSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.metadataprofile.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MetadataprofileSchemaQueryKey>
  >({
    queryKey: getApiV1MetadataprofileSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.metadataprofile.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MetadataprofileSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MetadataprofileSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metadataprofile.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1MetadataprofileSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigMetadataproviderQueryKey() {
  return ['api', '/api/v1/config/metadataprovider'] as const
}

export function getApiV1ConfigMetadataproviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.config.metadataprovider.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigMetadataproviderQueryKey>
  >({
    queryKey: getApiV1ConfigMetadataproviderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.metadataprovider.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigMetadataprovider<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigMetadataproviderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.metadataprovider.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigMetadataproviderQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigMetadataproviderIdQueryKey(
  params: Parameters<typeof client.api.v1.config.metadataprovider>[0],
) {
  return ['api', '/api/v1/config/metadataprovider/{id}', params] as const
}

export function getApiV1ConfigMetadataproviderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.config.metadataprovider>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigMetadataproviderIdQueryKey>
  >({
    queryKey: getApiV1ConfigMetadataproviderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config
        .metadataprovider(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigMetadataproviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.config.metadataprovider>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigMetadataproviderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ConfigMetadataproviderIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ConfigMetadataproviderIdMutationKey() {
  return ['api', '/api/v1/config/metadataprovider/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigMetadataproviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.config.metadataprovider>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigMetadataproviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.metadataprovider(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ConfigMetadataproviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.config.metadataprovider>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>[1]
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
    const mutationDefaults = getPutApiV1ConfigMetadataproviderIdMutationOptions<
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

export function getApiV1WantedMissingQueryKey(
  options?: Parameters<typeof client.api.v1.wanted.missing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/wanted/missing', keyArgs] as const
}

export function getApiV1WantedMissingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.wanted.missing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WantedMissingQueryKey>
  >({
    queryKey: getApiV1WantedMissingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.wanted.missing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WantedMissing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WantedMissingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.wanted.missing.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1WantedMissingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1WantedMissingIdQueryKey(
  params: Parameters<typeof client.api.v1.wanted.missing>[0],
) {
  return ['api', '/api/v1/wanted/missing/{id}', params] as const
}

export function getApiV1WantedMissingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.wanted.missing>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.wanted.missing>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WantedMissingIdQueryKey>
  >({
    queryKey: getApiV1WantedMissingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.wanted
        .missing(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WantedMissingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.wanted.missing>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WantedMissingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.wanted.missing>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1WantedMissingIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ConfigNamingQueryKey() {
  return ['api', '/api/v1/config/naming'] as const
}

export function getApiV1ConfigNamingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.naming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.naming.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.config.naming.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.naming.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigNamingQueryKey>
  >({
    queryKey: getApiV1ConfigNamingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.naming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigNaming<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.naming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.naming.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.naming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigNamingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.naming.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigNamingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigNamingIdQueryKey(
  params: Parameters<typeof client.api.v1.config.naming>[0],
) {
  return ['api', '/api/v1/config/naming/{id}', params] as const
}

export function getApiV1ConfigNamingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.config.naming>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.config.naming>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigNamingIdQueryKey>
  >({
    queryKey: getApiV1ConfigNamingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config
        .naming(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigNamingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.config.naming>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigNamingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.naming>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ConfigNamingIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ConfigNamingIdMutationKey() {
  return ['api', '/api/v1/config/naming/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigNamingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.config.naming>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.naming>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.naming>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigNamingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.naming(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ConfigNamingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.config.naming>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.naming>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.naming>['put']>[1]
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
    const mutationDefaults = getPutApiV1ConfigNamingIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ConfigNamingExamplesQueryKey(
  options?: Parameters<typeof client.api.v1.config.naming.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/config/naming/examples', keyArgs] as const
}

export function getApiV1ConfigNamingExamplesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.config.naming.examples.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigNamingExamplesQueryKey>
  >({
    queryKey: getApiV1ConfigNamingExamplesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.naming.examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigNamingExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigNamingExamplesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.naming.examples.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigNamingExamplesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1NotificationQueryKey() {
  return ['api', '/api/v1/notification'] as const
}

export function getApiV1NotificationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.notification.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.notification.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NotificationQueryKey>
  >({
    queryKey: getApiV1NotificationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.notification.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Notification<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1NotificationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.notification.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1NotificationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1NotificationMutationKey() {
  return ['api', '/api/v1/notification', 'POST'] as const
}

export function getPostApiV1NotificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.notification.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.notification.post>[0]
      options?: Parameters<typeof client.api.v1.notification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Notification<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.notification.post>[0]
            options?: Parameters<typeof client.api.v1.notification.post>[1]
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
    const mutationDefaults = getPostApiV1NotificationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1NotificationIdQueryKey(
  params: Parameters<typeof client.api.v1.notification>[0],
) {
  return ['api', '/api/v1/notification/{id}', params] as const
}

export function getApiV1NotificationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.notification>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.notification>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NotificationIdQueryKey>
  >({
    queryKey: getApiV1NotificationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .notification(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1NotificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.notification>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1NotificationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.notification>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1NotificationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1NotificationIdMutationKey() {
  return ['api', '/api/v1/notification/{id}', 'PUT'] as const
}

export function getPutApiV1NotificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.notification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.notification>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NotificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.notification>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.notification>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification>['put']>[1]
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
    const mutationDefaults = getPutApiV1NotificationIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1NotificationIdMutationKey() {
  return ['api', '/api/v1/notification/{id}', 'DELETE'] as const
}

export function getDeleteApiV1NotificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.notification>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.notification>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NotificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.notification>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.notification>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1NotificationIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1NotificationSchemaQueryKey() {
  return ['api', '/api/v1/notification/schema'] as const
}

export function getApiV1NotificationSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.notification.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NotificationSchemaQueryKey>
  >({
    queryKey: getApiV1NotificationSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.notification.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1NotificationSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1NotificationSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.notification.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1NotificationSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1NotificationTestMutationKey() {
  return ['api', '/api/v1/notification/test', 'POST'] as const
}

export function getPostApiV1NotificationTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.notification.test.post>[0]
      options?: Parameters<typeof client.api.v1.notification.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1NotificationTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.notification.test.post>[0]
            options?: Parameters<typeof client.api.v1.notification.test.post>[1]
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
    const mutationDefaults = getPostApiV1NotificationTestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1NotificationTestallMutationKey() {
  return ['api', '/api/v1/notification/testall', 'POST'] as const
}

export function getPostApiV1NotificationTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.notification.testall.post>[0]
      options?: Parameters<typeof client.api.v1.notification.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1NotificationTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.notification.testall.post>[0]
            options?: Parameters<typeof client.api.v1.notification.testall.post>[1]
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
    const mutationDefaults = getPostApiV1NotificationTestallMutationOptions<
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

export function getPostApiV1NotificationActionNameMutationKey() {
  return ['api', '/api/v1/notification/action/{name}', 'POST'] as const
}

export function getPostApiV1NotificationActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.notification.action>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.notification.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification.action(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1NotificationActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.notification.action>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.notification.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification.action>['post']>[1]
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
    const mutationDefaults = getPostApiV1NotificationActionNameMutationOptions<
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

export function getApiV1ParseQueryKey(options?: Parameters<typeof client.api.v1.parse.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/parse', keyArgs] as const
}

export function getApiV1ParseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.parse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.parse.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.parse.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.parse.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ParseQueryKey>
  >({
    queryKey: getApiV1ParseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.parse.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Parse<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.parse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.parse.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.parse.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ParseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.parse.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ParseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPingQueryKey>
  >({
    queryKey: getPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHeadPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getHeadPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(options?: Parameters<typeof client.ping.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadPingQueryKey>
  >({
    queryKey: getHeadPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ping.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHeadPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHeadPingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.head>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeadPingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1QualitydefinitionIdQueryKey(
  params: Parameters<typeof client.api.v1.qualitydefinition>[0],
) {
  return ['api', '/api/v1/qualitydefinition/{id}', params] as const
}

export function getApiV1QualitydefinitionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.qualitydefinition>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QualitydefinitionIdQueryKey>
  >({
    queryKey: getApiV1QualitydefinitionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .qualitydefinition(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QualitydefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.qualitydefinition>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QualitydefinitionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1QualitydefinitionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1QualitydefinitionIdMutationKey() {
  return ['api', '/api/v1/qualitydefinition/{id}', 'PUT'] as const
}

export function getPutApiV1QualitydefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.qualitydefinition>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1QualitydefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.qualitydefinition(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1QualitydefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.qualitydefinition>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['put']>[1]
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
    const mutationDefaults = getPutApiV1QualitydefinitionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1QualitydefinitionQueryKey() {
  return ['api', '/api/v1/qualitydefinition'] as const
}

export function getApiV1QualitydefinitionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.qualitydefinition.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QualitydefinitionQueryKey>
  >({
    queryKey: getApiV1QualitydefinitionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.qualitydefinition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Qualitydefinition<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QualitydefinitionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.qualitydefinition.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QualitydefinitionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1QualitydefinitionUpdateMutationKey() {
  return ['api', '/api/v1/qualitydefinition/update', 'PUT'] as const
}

export function getPutApiV1QualitydefinitionUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.qualitydefinition.update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.qualitydefinition.update.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.qualitydefinition.update.put>[0]
      options?: Parameters<typeof client.api.v1.qualitydefinition.update.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1QualitydefinitionUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.qualitydefinition.update.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1QualitydefinitionUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.qualitydefinition.update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualitydefinition.update.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.qualitydefinition.update.put>[0]
            options?: Parameters<typeof client.api.v1.qualitydefinition.update.put>[1]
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
    const mutationDefaults = getPutApiV1QualitydefinitionUpdateMutationOptions<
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

export function getApiV1QualityprofileQueryKey() {
  return ['api', '/api/v1/qualityprofile'] as const
}

export function getApiV1QualityprofileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.qualityprofile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QualityprofileQueryKey>
  >({
    queryKey: getApiV1QualityprofileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.qualityprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Qualityprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QualityprofileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.qualityprofile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QualityprofileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1QualityprofileMutationKey() {
  return ['api', '/api/v1/qualityprofile', 'POST'] as const
}

export function getPostApiV1QualityprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualityprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.qualityprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.qualityprofile.post>[0]
      options?: Parameters<typeof client.api.v1.qualityprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QualityprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.qualityprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Qualityprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualityprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualityprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.qualityprofile.post>[0]
            options?: Parameters<typeof client.api.v1.qualityprofile.post>[1]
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
    const mutationDefaults = getPostApiV1QualityprofileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1QualityprofileIdQueryKey(
  params: Parameters<typeof client.api.v1.qualityprofile>[0],
) {
  return ['api', '/api/v1/qualityprofile/{id}', params] as const
}

export function getApiV1QualityprofileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.qualityprofile>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QualityprofileIdQueryKey>
  >({
    queryKey: getApiV1QualityprofileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .qualityprofile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QualityprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.qualityprofile>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QualityprofileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1QualityprofileIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1QualityprofileIdMutationKey() {
  return ['api', '/api/v1/qualityprofile/{id}', 'PUT'] as const
}

export function getPutApiV1QualityprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.qualityprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1QualityprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.qualityprofile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.qualityprofile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['put']>[1]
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
    const mutationDefaults = getPutApiV1QualityprofileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1QualityprofileIdMutationKey() {
  return ['api', '/api/v1/qualityprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1QualityprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.qualityprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1QualityprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.qualityprofile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.qualityprofile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1QualityprofileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1QualityprofileSchemaQueryKey() {
  return ['api', '/api/v1/qualityprofile/schema'] as const
}

export function getApiV1QualityprofileSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.qualityprofile.schema.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QualityprofileSchemaQueryKey>
  >({
    queryKey: getApiV1QualityprofileSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.qualityprofile.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QualityprofileSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QualityprofileSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.qualityprofile.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QualityprofileSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiV1QueueIdMutationKey() {
  return ['api', '/api/v1/queue/{id}', 'DELETE'] as const
}

export function getDeleteApiV1QueueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.queue>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.queue>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.queue>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.queue>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.queue>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1QueueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.queue(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1QueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.queue>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.queue>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.queue>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.queue>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.queue>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1QueueIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1QueueBulkMutationKey() {
  return ['api', '/api/v1/queue/bulk', 'DELETE'] as const
}

export function getDeleteApiV1QueueBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.queue.bulk.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.queue.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.queue.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1QueueBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.queue.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1QueueBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.queue.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.queue.bulk.delete>[1]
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
    const mutationDefaults = getDeleteApiV1QueueBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1QueueQueryKey(options?: Parameters<typeof client.api.v1.queue.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/queue', keyArgs] as const
}

export function getApiV1QueueQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.queue.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.queue.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueueQueryKey>
  >({
    queryKey: getApiV1QueueQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.queue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Queue<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.queue.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QueueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.queue.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QueueQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1QueueGrabIdMutationKey() {
  return ['api', '/api/v1/queue/grab/{id}', 'POST'] as const
}

export function getPostApiV1QueueGrabIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.queue.grab>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.queue.grab>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.queue.grab>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.queue.grab>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.queue.grab>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QueueGrabIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.queue.grab(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1QueueGrabId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.queue.grab>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.queue.grab>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.queue.grab>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.queue.grab>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.queue.grab>['post']>[1]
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
    const mutationDefaults = getPostApiV1QueueGrabIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1QueueGrabBulkMutationKey() {
  return ['api', '/api/v1/queue/grab/bulk', 'POST'] as const
}

export function getPostApiV1QueueGrabBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.grab.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.queue.grab.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.queue.grab.bulk.post>[0]
      options?: Parameters<typeof client.api.v1.queue.grab.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QueueGrabBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.queue.grab.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1QueueGrabBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.grab.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.grab.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.queue.grab.bulk.post>[0]
            options?: Parameters<typeof client.api.v1.queue.grab.bulk.post>[1]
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
    const mutationDefaults = getPostApiV1QueueGrabBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1QueueDetailsQueryKey(
  options?: Parameters<typeof client.api.v1.queue.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/queue/details', keyArgs] as const
}

export function getApiV1QueueDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.queue.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.details.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.queue.details.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.queue.details.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueueDetailsQueryKey>
  >({
    queryKey: getApiV1QueueDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.queue.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QueueDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.queue.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.details.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QueueDetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.queue.details.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QueueDetailsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1QueueStatusQueryKey() {
  return ['api', '/api/v1/queue/status'] as const
}

export function getApiV1QueueStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.queue.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.queue.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.queue.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueueStatusQueryKey>
  >({
    queryKey: getApiV1QueueStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.queue.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QueueStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.queue.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QueueStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.queue.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QueueStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ReleaseQueryKey(options?: Parameters<typeof client.api.v1.release.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/release', keyArgs] as const
}

export function getApiV1ReleaseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.release.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.release.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.release.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReleaseQueryKey>
  >({
    queryKey: getApiV1ReleaseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.release.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Release<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.release.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.release.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReleaseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.release.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ReleaseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ReleaseMutationKey() {
  return ['api', '/api/v1/release', 'POST'] as const
}

export function getPostApiV1ReleaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.release.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.release.post>[0]
      options?: Parameters<typeof client.api.v1.release.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReleaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.release.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Release<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.release.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.release.post>[0]
            options?: Parameters<typeof client.api.v1.release.post>[1]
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
    const mutationDefaults = getPostApiV1ReleaseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ReleaseprofileQueryKey() {
  return ['api', '/api/v1/releaseprofile'] as const
}

export function getApiV1ReleaseprofileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.releaseprofile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReleaseprofileQueryKey>
  >({
    queryKey: getApiV1ReleaseprofileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.releaseprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Releaseprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReleaseprofileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.releaseprofile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ReleaseprofileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ReleaseprofileMutationKey() {
  return ['api', '/api/v1/releaseprofile', 'POST'] as const
}

export function getPostApiV1ReleaseprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releaseprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.releaseprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.releaseprofile.post>[0]
      options?: Parameters<typeof client.api.v1.releaseprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReleaseprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.releaseprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Releaseprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releaseprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.releaseprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.releaseprofile.post>[0]
            options?: Parameters<typeof client.api.v1.releaseprofile.post>[1]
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
    const mutationDefaults = getPostApiV1ReleaseprofileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ReleaseprofileIdQueryKey(
  params: Parameters<typeof client.api.v1.releaseprofile>[0],
) {
  return ['api', '/api/v1/releaseprofile/{id}', params] as const
}

export function getApiV1ReleaseprofileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.releaseprofile>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReleaseprofileIdQueryKey>
  >({
    queryKey: getApiV1ReleaseprofileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .releaseprofile(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReleaseprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.releaseprofile>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReleaseprofileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ReleaseprofileIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ReleaseprofileIdMutationKey() {
  return ['api', '/api/v1/releaseprofile/{id}', 'PUT'] as const
}

export function getPutApiV1ReleaseprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.releaseprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ReleaseprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.releaseprofile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.releaseprofile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['put']>[1]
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
    const mutationDefaults = getPutApiV1ReleaseprofileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ReleaseprofileIdMutationKey() {
  return ['api', '/api/v1/releaseprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ReleaseprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.releaseprofile>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ReleaseprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.releaseprofile(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.releaseprofile>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1ReleaseprofileIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ReleasePushMutationKey() {
  return ['api', '/api/v1/release/push', 'POST'] as const
}

export function getPostApiV1ReleasePushMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.release.push.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.release.push.post>[0]
      options?: Parameters<typeof client.api.v1.release.push.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReleasePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.release.push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ReleasePush<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.release.push.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.release.push.post>[0]
            options?: Parameters<typeof client.api.v1.release.push.post>[1]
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
    const mutationDefaults = getPostApiV1ReleasePushMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1RemotepathmappingQueryKey() {
  return ['api', '/api/v1/remotepathmapping'] as const
}

export function getApiV1RemotepathmappingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.remotepathmapping.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RemotepathmappingQueryKey>
  >({
    queryKey: getApiV1RemotepathmappingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.remotepathmapping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Remotepathmapping<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RemotepathmappingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.remotepathmapping.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1RemotepathmappingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1RemotepathmappingMutationKey() {
  return ['api', '/api/v1/remotepathmapping', 'POST'] as const
}

export function getPostApiV1RemotepathmappingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.remotepathmapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.remotepathmapping.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.remotepathmapping.post>[0]
      options?: Parameters<typeof client.api.v1.remotepathmapping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RemotepathmappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.remotepathmapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Remotepathmapping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.remotepathmapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.remotepathmapping.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.remotepathmapping.post>[0]
            options?: Parameters<typeof client.api.v1.remotepathmapping.post>[1]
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
    const mutationDefaults = getPostApiV1RemotepathmappingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1RemotepathmappingIdQueryKey(
  params: Parameters<typeof client.api.v1.remotepathmapping>[0],
) {
  return ['api', '/api/v1/remotepathmapping/{id}', params] as const
}

export function getApiV1RemotepathmappingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.remotepathmapping>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RemotepathmappingIdQueryKey>
  >({
    queryKey: getApiV1RemotepathmappingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .remotepathmapping(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1RemotepathmappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.remotepathmapping>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RemotepathmappingIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1RemotepathmappingIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1RemotepathmappingIdMutationKey() {
  return ['api', '/api/v1/remotepathmapping/{id}', 'PUT'] as const
}

export function getPutApiV1RemotepathmappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.remotepathmapping>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1RemotepathmappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.remotepathmapping(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.remotepathmapping>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['put']>[1]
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
    const mutationDefaults = getPutApiV1RemotepathmappingIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1RemotepathmappingIdMutationKey() {
  return ['api', '/api/v1/remotepathmapping/{id}', 'DELETE'] as const
}

export function getDeleteApiV1RemotepathmappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.remotepathmapping>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RemotepathmappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.remotepathmapping(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.remotepathmapping>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1RemotepathmappingIdMutationOptions<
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

export function getApiV1RenameQueryKey(options?: Parameters<typeof client.api.v1.rename.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rename', keyArgs] as const
}

export function getApiV1RenameQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.rename.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rename.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.rename.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.rename.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RenameQueryKey>
  >({
    queryKey: getApiV1RenameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.rename.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Rename<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.rename.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rename.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.rename.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RenameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.rename.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1RenameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1RetagQueryKey(options?: Parameters<typeof client.api.v1.retag.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/retag', keyArgs] as const
}

export function getApiV1RetagQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.retag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.retag.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.retag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.retag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RetagQueryKey>
  >({
    queryKey: getApiV1RetagQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.retag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Retag<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.retag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.retag.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.retag.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RetagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.retag.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1RetagQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1RootfolderQueryKey() {
  return ['api', '/api/v1/rootfolder'] as const
}

export function getApiV1RootfolderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.rootfolder.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RootfolderQueryKey>
  >({
    queryKey: getApiV1RootfolderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.rootfolder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Rootfolder<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RootfolderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.rootfolder.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1RootfolderQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1RootfolderMutationKey() {
  return ['api', '/api/v1/rootfolder', 'POST'] as const
}

export function getPostApiV1RootfolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rootfolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.rootfolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.rootfolder.post>[0]
      options?: Parameters<typeof client.api.v1.rootfolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RootfolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rootfolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Rootfolder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rootfolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.rootfolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.rootfolder.post>[0]
            options?: Parameters<typeof client.api.v1.rootfolder.post>[1]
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
    const mutationDefaults = getPostApiV1RootfolderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1RootfolderIdQueryKey(
  params: Parameters<typeof client.api.v1.rootfolder>[0],
) {
  return ['api', '/api/v1/rootfolder/{id}', params] as const
}

export function getApiV1RootfolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.rootfolder>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RootfolderIdQueryKey>
  >({
    queryKey: getApiV1RootfolderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .rootfolder(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1RootfolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.rootfolder>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RootfolderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1RootfolderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1RootfolderIdMutationKey() {
  return ['api', '/api/v1/rootfolder/{id}', 'PUT'] as const
}

export function getPutApiV1RootfolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.rootfolder>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.rootfolder>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1RootfolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rootfolder(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1RootfolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.rootfolder>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.rootfolder>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['put']>[1]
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
    const mutationDefaults = getPutApiV1RootfolderIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1RootfolderIdMutationKey() {
  return ['api', '/api/v1/rootfolder/{id}', 'DELETE'] as const
}

export function getDeleteApiV1RootfolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.rootfolder>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RootfolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rootfolder(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1RootfolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.rootfolder>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1RootfolderIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SearchQueryKey(options?: Parameters<typeof client.api.v1.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search', keyArgs] as const
}

export function getApiV1SearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SearchQueryKey>
  >({
    queryKey: getApiV1SearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Search<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SeriesQueryKey(options?: Parameters<typeof client.api.v1.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/series', keyArgs] as const
}

export function getApiV1SeriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesQueryKey>
  >({
    queryKey: getApiV1SeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Series<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SeriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.series.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SeriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getContentPathQueryKey(params: Parameters<typeof client.content>[0]) {
  return ['content', '/content/{path}', params] as const
}

export function getContentPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: Parameters<ReturnType<typeof client.content>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContentPathQueryKey>
  >({
    queryKey: getContentPathQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .content(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createContentPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.content>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContentPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContentPathQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPathQueryKey(params: Parameters<typeof client>[0]) {
  return ['{path}', '/{path}', params] as const
}

export function getPathQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPathQueryKey>
  >({
    queryKey: getPathQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPath<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPathQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SystemStatusQueryKey() {
  return ['api', '/api/v1/system/status'] as const
}

export function getApiV1SystemStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.system.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.system.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemStatusQueryKey>
  >({
    queryKey: getApiV1SystemStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.system.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SystemStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SystemStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SystemStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SystemRoutesQueryKey() {
  return ['api', '/api/v1/system/routes'] as const
}

export function getApiV1SystemRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.routes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.system.routes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.system.routes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemRoutesQueryKey>
  >({
    queryKey: getApiV1SystemRoutesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.system.routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SystemRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.routes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.routes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SystemRoutesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.routes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SystemRoutesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SystemRoutesDuplicateQueryKey() {
  return ['api', '/api/v1/system/routes/duplicate'] as const
}

export function getApiV1SystemRoutesDuplicateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.system.routes.duplicate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemRoutesDuplicateQueryKey>
  >({
    queryKey: getApiV1SystemRoutesDuplicateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.system.routes.duplicate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SystemRoutesDuplicate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SystemRoutesDuplicateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.routes.duplicate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SystemRoutesDuplicateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1SystemShutdownMutationKey() {
  return ['api', '/api/v1/system/shutdown', 'POST'] as const
}

export function getPostApiV1SystemShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.shutdown.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.system.shutdown.post>[0]
      options?: Parameters<typeof client.api.v1.system.shutdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SystemShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system.shutdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SystemShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.shutdown.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.system.shutdown.post>[0]
            options?: Parameters<typeof client.api.v1.system.shutdown.post>[1]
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
    const mutationDefaults = getPostApiV1SystemShutdownMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SystemRestartMutationKey() {
  return ['api', '/api/v1/system/restart', 'POST'] as const
}

export function getPostApiV1SystemRestartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.system.restart.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.system.restart.post>[0]
      options?: Parameters<typeof client.api.v1.system.restart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SystemRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system.restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SystemRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.restart.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.system.restart.post>[0]
            options?: Parameters<typeof client.api.v1.system.restart.post>[1]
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
    const mutationDefaults = getPostApiV1SystemRestartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1TagQueryKey() {
  return ['api', '/api/v1/tag'] as const
}

export function getApiV1TagQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.tag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagQueryKey>
  >({
    queryKey: getApiV1TagQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Tag<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tag.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1TagQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1TagMutationKey() {
  return ['api', '/api/v1/tag', 'POST'] as const
}

export function getPostApiV1TagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tag.post>[0]
      options?: Parameters<typeof client.api.v1.tag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1Tag<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tag.post>[0]
            options?: Parameters<typeof client.api.v1.tag.post>[1]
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
    const mutationDefaults = getPostApiV1TagMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1TagIdQueryKey(params: Parameters<typeof client.api.v1.tag>[0]) {
  return ['api', '/api/v1/tag/{id}', params] as const
}

export function getApiV1TagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagIdQueryKey>
  >({
    queryKey: getApiV1TagIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .tag(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1TagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1TagIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1TagIdMutationKey() {
  return ['api', '/api/v1/tag/{id}', 'PUT'] as const
}

export function getPutApiV1TagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.tag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1TagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[1]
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
    const mutationDefaults = getPutApiV1TagIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1TagIdMutationKey() {
  return ['api', '/api/v1/tag/{id}', 'DELETE'] as const
}

export function getDeleteApiV1TagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.tag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1TagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[1]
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
    const mutationDefaults = getDeleteApiV1TagIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1TagDetailQueryKey() {
  return ['api', '/api/v1/tag/detail'] as const
}

export function getApiV1TagDetailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.tag.detail.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagDetailQueryKey>
  >({
    queryKey: getApiV1TagDetailQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tag.detail.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1TagDetail<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagDetailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tag.detail.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1TagDetailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1TagDetailIdQueryKey(
  params: Parameters<typeof client.api.v1.tag.detail>[0],
) {
  return ['api', '/api/v1/tag/detail/{id}', params] as const
}

export function getApiV1TagDetailIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tag.detail>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.tag.detail>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagDetailIdQueryKey>
  >({
    queryKey: getApiV1TagDetailIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tag
        .detail(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1TagDetailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.tag.detail>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagDetailIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.tag.detail>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1TagDetailIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SystemTaskQueryKey() {
  return ['api', '/api/v1/system/task'] as const
}

export function getApiV1SystemTaskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.task.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.system.task.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.system.task.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemTaskQueryKey>
  >({
    queryKey: getApiV1SystemTaskQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.system.task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SystemTask<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.task.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.task.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SystemTaskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.task.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SystemTaskQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SystemTaskIdQueryKey(
  params: Parameters<typeof client.api.v1.system.task>[0],
) {
  return ['api', '/api/v1/system/task/{id}', params] as const
}

export function getApiV1SystemTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.system.task>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.system.task>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SystemTaskIdQueryKey>
  >({
    queryKey: getApiV1SystemTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.system
        .task(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SystemTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.system.task>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SystemTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.system.task>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SystemTaskIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigUiIdQueryKey(params: Parameters<typeof client.api.v1.config.ui>[0]) {
  return ['api', '/api/v1/config/ui/{id}', params] as const
}

export function getApiV1ConfigUiIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.config.ui>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.config.ui>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigUiIdQueryKey>
  >({
    queryKey: getApiV1ConfigUiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config
        .ui(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigUiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.config.ui>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigUiIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.ui>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigUiIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1ConfigUiIdMutationKey() {
  return ['api', '/api/v1/config/ui/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigUiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.config.ui>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.ui>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.ui>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigUiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.ui(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ConfigUiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.config.ui>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.ui>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.ui>['put']>[1]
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
    const mutationDefaults = getPutApiV1ConfigUiIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ConfigUiQueryKey() {
  return ['api', '/api/v1/config/ui'] as const
}

export function getApiV1ConfigUiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.config.ui.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigUiQueryKey>
  >({
    queryKey: getApiV1ConfigUiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.config.ui.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigUi<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigUiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.ui.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigUiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1UpdateQueryKey() {
  return ['api', '/api/v1/update'] as const
}

export function getApiV1UpdateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.update.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.update.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.update.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UpdateQueryKey>
  >({
    queryKey: getApiV1UpdateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1Update<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.update.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.update.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1UpdateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.update.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1UpdateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LogFileUpdateQueryKey() {
  return ['api', '/api/v1/log/file/update'] as const
}

export function getApiV1LogFileUpdateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.log.file.update.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LogFileUpdateQueryKey>
  >({
    queryKey: getApiV1LogFileUpdateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.log.file.update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1LogFileUpdate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LogFileUpdateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.log.file.update.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LogFileUpdateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LogFileUpdateFilenameQueryKey(
  params: Parameters<typeof client.api.v1.log.file.update>[0],
) {
  return ['api', '/api/v1/log/file/update/{filename}', params] as const
}

export function getApiV1LogFileUpdateFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.log.file.update>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.log.file.update>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LogFileUpdateFilenameQueryKey>
  >({
    queryKey: getApiV1LogFileUpdateFilenameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.log.file
        .update(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1LogFileUpdateFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.log.file.update>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LogFileUpdateFilenameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.log.file.update>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1LogFileUpdateFilenameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
