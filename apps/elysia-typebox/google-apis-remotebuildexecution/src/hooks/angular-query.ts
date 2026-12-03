import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV1alphaKey() {
  return ['v1alpha'] as const
}

export function getV1alphaNameQueryKey(params: Parameters<typeof client.v1alpha>[0]) {
  return ['v1alpha', '/v1alpha/{name}', params] as const
}

export function getV1alphaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1alphaNameQueryKey>
  >({
    queryKey: getV1alphaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1alphaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alphaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1alphaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteV1alphaNameMutationKey() {
  return ['v1alpha', '/v1alpha/{name}', 'DELETE'] as const
}

export function getDeleteV1alphaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1alpha>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1alphaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1alpha>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1alphaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchV1alphaNameMutationKey() {
  return ['v1alpha', '/v1alpha/{name}', 'PATCH'] as const
}

export function getPatchV1alphaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1alphaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchV1alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchV1alphaNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1alphaParentInstancesQueryKey(params: Parameters<typeof client.v1alpha>[0]) {
  return ['v1alpha', '/v1alpha/{parent}/instances', params] as const
}

export function getV1alphaParentInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['instances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alphaParentInstancesQueryKey>
  >({
    queryKey: getV1alphaParentInstancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha(params)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1alphaParentInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alphaParentInstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['instances']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1alphaParentInstancesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1alphaParentInstancesMutationKey() {
  return ['v1alpha', '/v1alpha/{parent}/instances', 'POST'] as const
}

export function getPostV1alphaParentInstancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha>['instances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['instances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alphaParentInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(params).instances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1alphaParentInstances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha>['instances']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha>['instances']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha>['instances']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1alphaParentInstancesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1alphaParentWorkerpoolsQueryKey(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha', '/v1alpha/{parent}/workerpools', params, keyArgs] as const
}

export function getV1alphaParentWorkerpoolsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alphaParentWorkerpoolsQueryKey>
  >({
    queryKey: getV1alphaParentWorkerpoolsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha(params)
        .workerpools.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1alphaParentWorkerpools<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alphaParentWorkerpoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1alphaParentWorkerpoolsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1alphaParentWorkerpoolsMutationKey() {
  return ['v1alpha', '/v1alpha/{parent}/workerpools', 'POST'] as const
}

export function getPostV1alphaParentWorkerpoolsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alphaParentWorkerpoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha(params).workerpools.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1alphaParentWorkerpools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1alpha>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha>['workerpools']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha>['workerpools']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1alphaParentWorkerpoolsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
