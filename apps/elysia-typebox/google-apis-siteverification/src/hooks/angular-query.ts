import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getTokenKey() {
  return ['token'] as const
}

export function getWebResourceKey() {
  return ['webResource'] as const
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
      options?: Parameters<typeof client.token.post>[1]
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

export function injectPostToken<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.token.post>[0]
          options?: Parameters<typeof client.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebResourceQueryKey() {
  return ['webResource', '/webResource'] as const
}

export function getWebResourceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webResource.get>>['error'], null>,
>(options?: Parameters<typeof client.webResource.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebResourceQueryKey>
  >({
    queryKey: getWebResourceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webResource.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWebResource<
  TData = Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webResource.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webResource.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webResource.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebResourceQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostWebResourceMutationKey() {
  return ['webResource', '/webResource', 'POST'] as const
}

export function getPostWebResourceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webResource.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webResource.post>[0]
      options: Parameters<typeof client.webResource.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webResource.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebResource<
  TError = Exclude<Awaited<ReturnType<typeof client.webResource.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webResource.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webResource.post>[0]
          options: Parameters<typeof client.webResource.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebResourceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebResourceIdQueryKey(params: Parameters<typeof client.webResource>[0]) {
  return ['webResource', '/webResource/{id}', params] as const
}

export function getWebResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.webResource>[0],
  options?: Parameters<ReturnType<typeof client.webResource>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebResourceIdQueryKey>
  >({
    queryKey: getWebResourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webResource(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.webResource>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webResource>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webResource>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebResourceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutWebResourceIdMutationKey() {
  return ['webResource', '/webResource/{id}', 'PUT'] as const
}

export function getPutWebResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webResource>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webResource>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webResource>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webResource>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webResource(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWebResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webResource>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webResource>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webResource>['put']>[0]
          options?: Parameters<ReturnType<typeof client.webResource>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWebResourceIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteWebResourceIdMutationKey() {
  return ['webResource', '/webResource/{id}', 'DELETE'] as const
}

export function getDeleteWebResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webResource>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webResource>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webResource>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webResource>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webResource(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webResource>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webResource>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webResource>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webResource>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebResourceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchWebResourceIdMutationKey() {
  return ['webResource', '/webResource/{id}', 'PATCH'] as const
}

export function getPatchWebResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webResource>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webResource>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webResource>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.webResource>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWebResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webResource(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchWebResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webResource>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webResource>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webResource>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.webResource>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.webResource>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWebResourceIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
