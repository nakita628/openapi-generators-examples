import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getClitokenKey() {
  return ['clitoken'] as const
}

export function getEnvironmentsKey() {
  return ['environments'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getWebtokenKey() {
  return ['webtoken'] as const
}

export function getPostClitokenNameMutationKey() {
  return ['clitoken', '/clitoken/{Name}', 'POST'] as const
}

export function getPostClitokenNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clitoken>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.clitoken>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clitoken>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.clitoken>['post']>[0]
      options?: Parameters<ReturnType<typeof client.clitoken>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClitokenNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clitoken(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostClitokenName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.clitoken>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clitoken>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.clitoken>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.clitoken>['post']>[0]
          options?: Parameters<ReturnType<typeof client.clitoken>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClitokenNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEnvironmentsNameQueryKey(params: Parameters<typeof client.environments>[0]) {
  return ['environments', '/environments/{Name}', params] as const
}

export function getEnvironmentsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsNameQueryKey>
  >({
    queryKey: getEnvironmentsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEnvironmentsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvironmentsNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutEnvironmentsNameMutationKey() {
  return ['environments', '/environments/{Name}', 'PUT'] as const
}

export function getPutEnvironmentsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnvironmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutEnvironmentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.environments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutEnvironmentsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteEnvironmentsNameMutationKey() {
  return ['environments', '/environments/{Name}', 'DELETE'] as const
}

export function getDeleteEnvironmentsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteEnvironmentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvironmentsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchEnvironmentsNameMutationKey() {
  return ['environments', '/environments/{Name}', 'PATCH'] as const
}

export function getPatchEnvironmentsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEnvironmentsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchEnvironmentsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchEnvironmentsNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostWebtokenNameMutationKey() {
  return ['webtoken', '/webtoken/{Name}', 'POST'] as const
}

export function getPostWebtokenNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webtoken>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webtoken>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webtoken>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webtoken>['post']>[0]
      options?: Parameters<ReturnType<typeof client.webtoken>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebtokenNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webtoken(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebtokenName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webtoken>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webtoken>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webtoken>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webtoken>['post']>[0]
          options?: Parameters<ReturnType<typeof client.webtoken>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebtokenNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEnvironmentsQueryKey(options?: Parameters<typeof client.environments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments', keyArgs] as const
}

export function getEnvironmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(options?: Parameters<typeof client.environments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentsQueryKey>
  >({
    queryKey: getEnvironmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.environments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEnvironments<
  TData = Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvironmentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostMetricsEnvironmentsEnvironmentNameMutationKey() {
  return ['metrics', '/metrics/environments/{EnvironmentName}', 'POST'] as const
}

export function getPostMetricsEnvironmentsEnvironmentNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.environments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metrics.environments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metrics.environments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metrics.environments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.metrics.environments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetricsEnvironmentsEnvironmentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metrics.environments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMetricsEnvironmentsEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metrics.environments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.metrics.environments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metrics.environments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.metrics.environments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.metrics.environments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMetricsEnvironmentsEnvironmentNameMutationOptions<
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
