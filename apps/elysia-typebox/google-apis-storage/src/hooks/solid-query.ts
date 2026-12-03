import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getBKey() {
  return ['b'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getBQueryKey(options: Parameters<typeof client.b.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b', keyArgs] as const
}

export function getBQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.b.get>>['error'], null>,
>(options: Parameters<typeof client.b.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBQueryKey>
  >({
    queryKey: getBQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.b.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createB<
  TData = Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.b.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.b.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.b.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBMutationKey() {
  return ['b', '/b', 'POST'] as const
}

export function getPostBMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.b.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.b.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.b.post>[0]; options: Parameters<typeof client.b.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostBMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostB<
  TError = Exclude<Awaited<ReturnType<typeof client.b.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.b.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.b.post>[0]
            options: Parameters<typeof client.b.post>[1]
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
    const mutationDefaults = getPostBMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}', params, keyArgs] as const
}

export function getBBucketQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketQueryKey>
  >({
    queryKey: getBBucketQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucket<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client.b>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBBucketQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutBBucketMutationKey() {
  return ['b', '/b/{bucket}', 'PUT'] as const
}

export function getPutBBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['put']>[0]
      options?: Parameters<ReturnType<typeof client.b>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client.b>['put']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['put']>[0]
            options?: Parameters<ReturnType<typeof client.b>['put']>[1]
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
    const mutationDefaults = getPutBBucketMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteBBucketMutationKey() {
  return ['b', '/b/{bucket}', 'DELETE'] as const
}

export function getDeleteBBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.b>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.b>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.b>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.b>['delete']>[1]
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
    const mutationDefaults = getDeleteBBucketMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchBBucketMutationKey() {
  return ['b', '/b/{bucket}', 'PATCH'] as const
}

export function getPatchBBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.b>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.b>['patch']>[1]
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
    const mutationDefaults = getPatchBBucketMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketAclQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/acl', params, keyArgs] as const
}

export function getBBucketAclQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketAclQueryKey>
  >({
    queryKey: getBBucketAclQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .acl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['acl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketAclQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['acl']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBBucketAclQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostBBucketAclMutationKey() {
  return ['b', '/b/{bucket}/acl', 'POST'] as const
}

export function getPostBBucketAclMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['acl']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['acl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketAclMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).acl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBBucketAcl<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['acl']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['acl']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['acl']['post']>[1]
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
    const mutationDefaults = getPostBBucketAclMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketAclEntityQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/acl/{entity}', params, params2, keyArgs] as const
}

export function getBBucketAclEntityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketAclEntityQueryKey>
  >({
    queryKey: getBBucketAclEntityQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .acl(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketAclEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketAclEntityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBBucketAclEntityQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutBBucketAclEntityMutationKey() {
  return ['b', '/b/{bucket}/acl/{entity}', 'PUT'] as const
}

export function getPutBBucketAclEntityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).acl(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['put']>[1]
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
    const mutationDefaults = getPutBBucketAclEntityMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteBBucketAclEntityMutationKey() {
  return ['b', '/b/{bucket}/acl/{entity}', 'DELETE'] as const
}

export function getDeleteBBucketAclEntityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).acl(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['delete']>[1]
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
    const mutationDefaults = getDeleteBBucketAclEntityMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchBBucketAclEntityMutationKey() {
  return ['b', '/b/{bucket}/acl/{entity}', 'PATCH'] as const
}

export function getPatchBBucketAclEntityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).acl(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBBucketAclEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['acl']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['acl']>['patch']>[1]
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
    const mutationDefaults = getPatchBBucketAclEntityMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketDefaultObjectAclQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/defaultObjectAcl', params, keyArgs] as const
}

export function getBBucketDefaultObjectAclQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketDefaultObjectAclQueryKey>
  >({
    queryKey: getBBucketDefaultObjectAclQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .defaultObjectAcl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketDefaultObjectAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketDefaultObjectAclQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBBucketDefaultObjectAclQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBBucketDefaultObjectAclMutationKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl', 'POST'] as const
}

export function getPostBBucketDefaultObjectAclMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketDefaultObjectAclMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).defaultObjectAcl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBBucketDefaultObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']['post']>[1]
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
    const mutationDefaults = getPostBBucketDefaultObjectAclMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketDefaultObjectAclEntityQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', params, params2, keyArgs] as const
}

export function getBBucketDefaultObjectAclEntityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketDefaultObjectAclEntityQueryKey>
  >({
    queryKey: getBBucketDefaultObjectAclEntityQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .defaultObjectAcl(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketDefaultObjectAclEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketDefaultObjectAclEntityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBBucketDefaultObjectAclEntityQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutBBucketDefaultObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', 'PUT'] as const
}

export function getPutBBucketDefaultObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketDefaultObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).defaultObjectAcl(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['put']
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
    const mutationDefaults = getPutBBucketDefaultObjectAclEntityMutationOptions<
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

export function getDeleteBBucketDefaultObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', 'DELETE'] as const
}

export function getDeleteBBucketDefaultObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketDefaultObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).defaultObjectAcl(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['delete']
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
    const mutationDefaults = getDeleteBBucketDefaultObjectAclEntityMutationOptions<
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

export function getPatchBBucketDefaultObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/defaultObjectAcl/{entity}', 'PATCH'] as const
}

export function getPatchBBucketDefaultObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketDefaultObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).defaultObjectAcl(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBBucketDefaultObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['defaultObjectAcl']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['defaultObjectAcl']>['patch']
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
    const mutationDefaults = getPatchBBucketDefaultObjectAclEntityMutationOptions<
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

export function getBBucketIamQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/iam', params, keyArgs] as const
}

export function getBBucketIamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketIamQueryKey>
  >({
    queryKey: getBBucketIamQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .iam.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketIam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['iam']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketIamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['iam']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBBucketIamQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutBBucketIamMutationKey() {
  return ['b', '/b/{bucket}/iam', 'PUT'] as const
}

export function getPutBBucketIamMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['iam']['put']>[0]
      options?: Parameters<ReturnType<typeof client.b>['iam']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketIamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).iam.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBBucketIam<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['iam']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['iam']['put']>[0]
            options?: Parameters<ReturnType<typeof client.b>['iam']['put']>[1]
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
    const mutationDefaults = getPutBBucketIamMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketIamTestPermissionsQueryKey(
  params: Parameters<typeof client.b>[0],
  options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/iam/testPermissions', params, keyArgs] as const
}

export function getBBucketIamTestPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketIamTestPermissionsQueryKey>
  >({
    queryKey: getBBucketIamTestPermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .iam.testPermissions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketIamTestPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['iam']['testPermissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketIamTestPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.b>['iam']['testPermissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBBucketIamTestPermissionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBBucketLockRetentionPolicyMutationKey() {
  return ['b', '/b/{bucket}/lockRetentionPolicy', 'POST'] as const
}

export function getPostBBucketLockRetentionPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[0]
      options: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketLockRetentionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).lockRetentionPolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBBucketLockRetentionPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[0]
            options: Parameters<ReturnType<typeof client.b>['lockRetentionPolicy']['post']>[1]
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
    const mutationDefaults = getPostBBucketLockRetentionPolicyMutationOptions<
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

export function getBBucketNotificationConfigsQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/notificationConfigs', params, keyArgs] as const
}

export function getBBucketNotificationConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketNotificationConfigsQueryKey>
  >({
    queryKey: getBBucketNotificationConfigsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .notificationConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketNotificationConfigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketNotificationConfigsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBBucketNotificationConfigsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBBucketNotificationConfigsMutationKey() {
  return ['b', '/b/{bucket}/notificationConfigs', 'POST'] as const
}

export function getPostBBucketNotificationConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketNotificationConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).notificationConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBBucketNotificationConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['notificationConfigs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['notificationConfigs']['post']>[1]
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
    const mutationDefaults = getPostBBucketNotificationConfigsMutationOptions<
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

export function getBBucketNotificationConfigsNotificationQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/notificationConfigs/{notification}', params, params2, keyArgs] as const
}

export function getBBucketNotificationConfigsNotificationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketNotificationConfigsNotificationQueryKey>
  >({
    queryKey: getBBucketNotificationConfigsNotificationQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .notificationConfigs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketNotificationConfigsNotification<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketNotificationConfigsNotificationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBBucketNotificationConfigsNotificationQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteBBucketNotificationConfigsNotificationMutationKey() {
  return ['b', '/b/{bucket}/notificationConfigs/{notification}', 'DELETE'] as const
}

export function getDeleteBBucketNotificationConfigsNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketNotificationConfigsNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .notificationConfigs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBBucketNotificationConfigsNotification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['notificationConfigs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.b>['notificationConfigs']>['delete']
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
    const mutationDefaults = getDeleteBBucketNotificationConfigsNotificationMutationOptions<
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

export function getBBucketOQueryKey(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o', params, keyArgs] as const
}

export function getBBucketOQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>['error'], null>,
>(
  params: Parameters<typeof client.b>[0],
  options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOQueryKey>
  >({
    queryKey: getBBucketOQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketO<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['o']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketOQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.b>['o']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBBucketOQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostBBucketOMutationKey() {
  return ['b', '/b/{bucket}/o', 'POST'] as const
}

export function getPostBBucketOMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['o']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['o']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketOMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBBucketO<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['o']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['o']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['o']['post']>[1]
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
    const mutationDefaults = getPostBBucketOMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBBucketOWatchMutationKey() {
  return ['b', '/b/{bucket}/o/watch', 'POST'] as const
}

export function getPostBBucketOWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.b>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketOWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o.watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBBucketOWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.b>['o']['watch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.b>['o']['watch']['post']>[1]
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
    const mutationDefaults = getPostBBucketOWatchMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketOObjectQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}', params, params2, keyArgs] as const
}

export function getBBucketOObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectQueryKey>
  >({
    queryKey: getBBucketOObjectQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketOObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketOObjectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBBucketOObjectQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutBBucketOObjectMutationKey() {
  return ['b', '/b/{bucket}/o/{object}', 'PUT'] as const
}

export function getPutBBucketOObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketOObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['put']>[1]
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
    const mutationDefaults = getPutBBucketOObjectMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteBBucketOObjectMutationKey() {
  return ['b', '/b/{bucket}/o/{object}', 'DELETE'] as const
}

export function getDeleteBBucketOObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketOObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['delete']>[1]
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
    const mutationDefaults = getDeleteBBucketOObjectMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchBBucketOObjectMutationKey() {
  return ['b', '/b/{bucket}/o/{object}', 'PATCH'] as const
}

export function getPatchBBucketOObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketOObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBBucketOObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['patch']>[1]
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
    const mutationDefaults = getPatchBBucketOObjectMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketOObjectAclQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/acl', params, params2, keyArgs] as const
}

export function getBBucketOObjectAclQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectAclQueryKey>
  >({
    queryKey: getBBucketOObjectAclQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .acl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketOObjectAcl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketOObjectAclQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBBucketOObjectAclQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostBBucketOObjectAclMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/acl', 'POST'] as const
}

export function getPostBBucketOObjectAclMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBBucketOObjectAclMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).acl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBBucketOObjectAcl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']['post']>[1]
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
    const mutationDefaults = getPostBBucketOObjectAclMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketOObjectAclEntityQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', params, params2, params3, keyArgs] as const
}

export function getBBucketOObjectAclEntityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectAclEntityQueryKey>
  >({
    queryKey: getBBucketOObjectAclEntityQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .acl(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketOObjectAclEntity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketOObjectAclEntityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBBucketOObjectAclEntityQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutBBucketOObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', 'PUT'] as const
}

export function getPutBBucketOObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketOObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).acl(params3).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['put']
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
    const mutationDefaults = getPutBBucketOObjectAclEntityMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
      params3(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteBBucketOObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', 'DELETE'] as const
}

export function getDeleteBBucketOObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBBucketOObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).acl(params3).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['delete']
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
    const mutationDefaults = getDeleteBBucketOObjectAclEntityMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchBBucketOObjectAclEntityMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/acl/{entity}', 'PATCH'] as const
}

export function getPatchBBucketOObjectAclEntityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBBucketOObjectAclEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).acl(params3).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchBBucketOObjectAclEntity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.b>['o']>['acl']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['acl']>['patch']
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
    const mutationDefaults = getPatchBBucketOObjectAclEntityMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketOObjectIamQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/iam', params, params2, keyArgs] as const
}

export function getBBucketOObjectIamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectIamQueryKey>
  >({
    queryKey: getBBucketOObjectIamQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .iam.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketOObjectIam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketOObjectIamQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBBucketOObjectIamQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutBBucketOObjectIamMutationKey() {
  return ['b', '/b/{bucket}/o/{object}/iam', 'PUT'] as const
}

export function getPutBBucketOObjectIamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBBucketOObjectIamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).iam.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutBBucketOObjectIam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['iam']['put']>[1]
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
    const mutationDefaults = getPutBBucketOObjectIamMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBBucketOObjectIamTestPermissionsQueryKey(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['b', '/b/{bucket}/o/{object}/iam/testPermissions', params, params2, keyArgs] as const
}

export function getBBucketOObjectIamTestPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBBucketOObjectIamTestPermissionsQueryKey>
  >({
    queryKey: getBBucketOObjectIamTestPermissionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .iam.testPermissions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBBucketOObjectIamTestPermissions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBBucketOObjectIamTestPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.b>['o']>['iam']['testPermissions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBBucketOObjectIamTestPermissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostBDestinationBucketODestinationObjectComposeMutationKey() {
  return ['b', '/b/{destinationBucket}/o/{destinationObject}/compose', 'POST'] as const
}

export function getPostBDestinationBucketODestinationObjectComposeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBDestinationBucketODestinationObjectComposeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.b(params).o(params2).compose.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBDestinationBucketODestinationObjectCompose<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['compose']['post']>[1]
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
    const mutationDefaults = getPostBDestinationBucketODestinationObjectComposeMutationOptions<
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

export function getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectMutationKey() {
  return [
    'b',
    '/b/{sourceBucket}/o/{sourceObject}/copyTo/b/{destinationBucket}/o/{destinationObject}',
    'POST',
  ] as const
}

export function getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .copyTo.b(params3)
        .o(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['copyTo']['b']>['o']
              >['post']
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
    const mutationDefaults =
      getPostBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObjectMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectMutationKey() {
  return [
    'b',
    '/b/{sourceBucket}/o/{sourceObject}/rewriteTo/b/{destinationBucket}/o/{destinationObject}',
    'POST',
  ] as const
}

export function getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.b>[0],
  params2: Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .b(params)
        .o(params2)
        .rewriteTo.b(params3)
        .o(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObject<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.b>[0],
  params2: () => Parameters<ReturnType<typeof client.b>['o']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.b>['o']>['rewriteTo']['b']>['o']
              >['post']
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
    const mutationDefaults =
      getPostBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObjectMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostChannelsStopMutationKey() {
  return ['channels', '/channels/stop', 'POST'] as const
}

export function getPostChannelsStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.stop.post>[0]
      options?: Parameters<typeof client.channels.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostChannelsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.stop.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.stop.post>[0]
            options?: Parameters<typeof client.channels.stop.post>[1]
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
    const mutationDefaults = getPostChannelsStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProjectsProjectIdHmacKeysQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/hmacKeys', params, keyArgs] as const
}

export function getProjectsProjectIdHmacKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdHmacKeysQueryKey>
  >({
    queryKey: getProjectsProjectIdHmacKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .hmacKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsProjectIdHmacKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdHmacKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectIdHmacKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostProjectsProjectIdHmacKeysMutationKey() {
  return ['projects', '/projects/{projectId}/hmacKeys', 'POST'] as const
}

export function getPostProjectsProjectIdHmacKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[0]
      options: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdHmacKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).hmacKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectsProjectIdHmacKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['hmacKeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[0]
            options: Parameters<ReturnType<typeof client.projects>['hmacKeys']['post']>[1]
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
    const mutationDefaults = getPostProjectsProjectIdHmacKeysMutationOptions<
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

export function getProjectsProjectIdHmacKeysAccessIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/hmacKeys/{accessId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdHmacKeysAccessIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdHmacKeysAccessIdQueryKey>
  >({
    queryKey: getProjectsProjectIdHmacKeysAccessIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .hmacKeys(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsProjectIdHmacKeysAccessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdHmacKeysAccessIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectIdHmacKeysAccessIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutProjectsProjectIdHmacKeysAccessIdMutationKey() {
  return ['projects', '/projects/{projectId}/hmacKeys/{accessId}', 'PUT'] as const
}

export function getPutProjectsProjectIdHmacKeysAccessIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdHmacKeysAccessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).hmacKeys(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutProjectsProjectIdHmacKeysAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['put']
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
    const mutationDefaults = getPutProjectsProjectIdHmacKeysAccessIdMutationOptions<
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

export function getDeleteProjectsProjectIdHmacKeysAccessIdMutationKey() {
  return ['projects', '/projects/{projectId}/hmacKeys/{accessId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdHmacKeysAccessIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdHmacKeysAccessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).hmacKeys(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteProjectsProjectIdHmacKeysAccessId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.projects>['hmacKeys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['hmacKeys']>['delete']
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
    const mutationDefaults = getDeleteProjectsProjectIdHmacKeysAccessIdMutationOptions<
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

export function getProjectsProjectIdServiceAccountQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/serviceAccount', params, keyArgs] as const
}

export function getProjectsProjectIdServiceAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdServiceAccountQueryKey>
  >({
    queryKey: getProjectsProjectIdServiceAccountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .serviceAccount.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProjectsProjectIdServiceAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['serviceAccount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdServiceAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['serviceAccount']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectIdServiceAccountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
