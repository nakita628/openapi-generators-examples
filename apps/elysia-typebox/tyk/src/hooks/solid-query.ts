import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getHelloKey() {
  return ['hello'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getTykKey() {
  return ['tyk'] as const
}

export function getListenPathKey() {
  return ['{listen_path}'] as const
}

export function getHelloQueryKey() {
  return ['hello', '/hello'] as const
}

export function getHelloQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hello.get>>['error'], null>,
>(options?: Parameters<typeof client.hello.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHelloQueryKey>
  >({
    queryKey: getHelloQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hello.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHello<
  TData = Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hello.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHelloQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hello.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHelloQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReadyQueryKey() {
  return ['ready', '/ready'] as const
}

export function getReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReadyQueryKey>
  >({
    queryKey: getReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReadyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReadyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTykApisQueryKey() {
  return ['tyk', '/tyk/apis'] as const
}

export function getTykApisQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.apis.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykApisQueryKey>
  >({
    queryKey: getTykApisQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykApis<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykApisQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.apis.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykApisQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTykApisMutationKey() {
  return ['tyk', '/tyk/apis', 'POST'] as const
}

export function getPostTykApisMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.apis.post>[0]
      options?: Parameters<typeof client.tyk.apis.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykApisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.apis.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykApis<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.apis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.apis.post>[0]
            options?: Parameters<typeof client.tyk.apis.post>[1]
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
    const mutationDefaults = getPostTykApisMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykApisApiIDQueryKey(params: Parameters<typeof client.tyk.apis>[0]) {
  return ['tyk', '/tyk/apis/{apiID}', params] as const
}

export function getTykApisApiIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykApisApiIDQueryKey>
  >({
    queryKey: getTykApisApiIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk
        .apis(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykApisApiID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tyk.apis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykApisApiIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykApisApiIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTykApisApiIDMutationKey() {
  return ['tyk', '/tyk/apis/{apiID}', 'PUT'] as const
}

export function getPutTykApisApiIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.apis>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.apis>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTykApisApiIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.apis(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTykApisApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.apis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.apis>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis>['put']>[1]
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
    const mutationDefaults = getPutTykApisApiIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykApisApiIDMutationKey() {
  return ['tyk', '/tyk/apis/{apiID}', 'DELETE'] as const
}

export function getDeleteTykApisApiIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.apis>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykApisApiIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.apis(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykApisApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.apis>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis>['delete']>[1]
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
    const mutationDefaults = getDeleteTykApisApiIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykApisApiIDVersionsQueryKey(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/{apiID}/versions', params, keyArgs] as const
}

export function getTykApisApiIDVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykApisApiIDVersionsQueryKey>
  >({
    queryKey: getTykApisApiIDVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk
        .apis(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykApisApiIDVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.apis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykApisApiIDVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTykApisApiIDVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTykApisOasQueryKey(options?: Parameters<typeof client.tyk.apis.oas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas', keyArgs] as const
}

export function getTykApisOasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.apis.oas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykApisOasQueryKey>
  >({
    queryKey: getTykApisOasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.apis.oas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykApisOas<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykApisOasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.apis.oas.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykApisOasQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTykApisOasMutationKey() {
  return ['tyk', '/tyk/apis/oas', 'POST'] as const
}

export function getPostTykApisOasMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.apis.oas.post>[0]
      options?: Parameters<typeof client.tyk.apis.oas.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykApisOasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.apis.oas.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykApisOas<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.apis.oas.post>[0]
            options?: Parameters<typeof client.tyk.apis.oas.post>[1]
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
    const mutationDefaults = getPostTykApisOasMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykApisOasApiIDQueryKey(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/{apiID}', params, keyArgs] as const
}

export function getTykApisOasApiIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykApisOasApiIDQueryKey>
  >({
    queryKey: getTykApisOasApiIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.apis
        .oas(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykApisOasApiID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.apis.oas>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykApisOasApiIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykApisOasApiIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTykApisOasApiIDMutationKey() {
  return ['tyk', '/tyk/apis/oas/{apiID}', 'PUT'] as const
}

export function getPutTykApisOasApiIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.apis.oas>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTykApisOasApiIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.apis.oas(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.apis.oas>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['put']>[1]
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
    const mutationDefaults = getPutTykApisOasApiIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykApisOasApiIDMutationKey() {
  return ['tyk', '/tyk/apis/oas/{apiID}', 'DELETE'] as const
}

export function getDeleteTykApisOasApiIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.apis.oas>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykApisOasApiIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.apis.oas(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.apis.oas>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['delete']>[1]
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
    const mutationDefaults = getDeleteTykApisOasApiIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchTykApisOasApiIDMutationKey() {
  return ['tyk', '/tyk/apis/oas/{apiID}', 'PATCH'] as const
}

export function getPatchTykApisOasApiIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.apis.oas>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTykApisOasApiIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.apis.oas(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.apis.oas>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['patch']>[1]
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
    const mutationDefaults = getPatchTykApisOasApiIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykApisOasApiIDExportQueryKey(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/{apiID}/export', params, keyArgs] as const
}

export function getTykApisOasApiIDExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['export']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykApisOasApiIDExportQueryKey>
  >({
    queryKey: getTykApisOasApiIDExportQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.apis
        .oas(params)
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykApisOasApiIDExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.apis.oas>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykApisOasApiIDExportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['export']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTykApisOasApiIDExportQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTykApisOasApiIDVersionsQueryKey(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/{apiID}/versions', params, keyArgs] as const
}

export function getTykApisOasApiIDVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.apis.oas>[0],
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykApisOasApiIDVersionsQueryKey>
  >({
    queryKey: getTykApisOasApiIDVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.apis
        .oas(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykApisOasApiIDVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.apis.oas>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykApisOasApiIDVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTykApisOasApiIDVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTykApisOasExportQueryKey(
  options?: Parameters<typeof client.tyk.apis.oas.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/export', keyArgs] as const
}

export function getTykApisOasExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.apis.oas.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykApisOasExportQueryKey>
  >({
    queryKey: getTykApisOasExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.apis.oas.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykApisOasExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykApisOasExportQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.apis.oas.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykApisOasExportQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTykApisOasImportMutationKey() {
  return ['tyk', '/tyk/apis/oas/import', 'POST'] as const
}

export function getPostTykApisOasImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.apis.oas.import.post>[0]
      options?: Parameters<typeof client.tyk.apis.oas.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykApisOasImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.apis.oas.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykApisOasImport<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tyk.apis.oas.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.apis.oas.import.post>[0]
            options?: Parameters<typeof client.tyk.apis.oas.import.post>[1]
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
    const mutationDefaults = getPostTykApisOasImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykMcpsQueryKey() {
  return ['tyk', '/tyk/mcps'] as const
}

export function getTykMcpsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.mcps.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.mcps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykMcpsQueryKey>
  >({
    queryKey: getTykMcpsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.mcps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykMcps<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.mcps.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykMcpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.mcps.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykMcpsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTykMcpsMutationKey() {
  return ['tyk', '/tyk/mcps', 'POST'] as const
}

export function getPostTykMcpsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.mcps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.mcps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.mcps.post>[0]
      options?: Parameters<typeof client.tyk.mcps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykMcpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.mcps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykMcps<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.mcps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.mcps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.mcps.post>[0]
            options?: Parameters<typeof client.tyk.mcps.post>[1]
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
    const mutationDefaults = getPostTykMcpsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykMcpsApiIDQueryKey(
  params: Parameters<typeof client.tyk.mcps>[0],
  options?: Parameters<ReturnType<typeof client.tyk.mcps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/mcps/{apiID}', params, keyArgs] as const
}

export function getTykMcpsApiIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.mcps>[0],
  options?: Parameters<ReturnType<typeof client.tyk.mcps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykMcpsApiIDQueryKey>
  >({
    queryKey: getTykMcpsApiIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk
        .mcps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykMcpsApiID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tyk.mcps>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykMcpsApiIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.mcps>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykMcpsApiIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTykMcpsApiIDMutationKey() {
  return ['tyk', '/tyk/mcps/{apiID}', 'PUT'] as const
}

export function getPutTykMcpsApiIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.mcps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTykMcpsApiIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.mcps(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTykMcpsApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.mcps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.mcps>['put']>[1]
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
    const mutationDefaults = getPutTykMcpsApiIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykMcpsApiIDMutationKey() {
  return ['tyk', '/tyk/mcps/{apiID}', 'DELETE'] as const
}

export function getDeleteTykMcpsApiIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.mcps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykMcpsApiIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.mcps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykMcpsApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.mcps>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.mcps>['delete']>[1]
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
    const mutationDefaults = getDeleteTykMcpsApiIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykCacheApiIDMutationKey() {
  return ['tyk', '/tyk/cache/{apiID}', 'DELETE'] as const
}

export function getDeleteTykCacheApiIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.cache>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.cache>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.cache>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykCacheApiIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.cache(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykCacheApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.cache>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.cache>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.cache>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.cache>['delete']>[1]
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
    const mutationDefaults = getDeleteTykCacheApiIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykCacheJwksApiIDMutationKey() {
  return ['tyk', '/tyk/cache/jwks/{apiID}', 'DELETE'] as const
}

export function getDeleteTykCacheJwksApiIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.cache.jwks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.cache.jwks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.cache.jwks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykCacheJwksApiIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.cache.jwks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykCacheJwksApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.cache.jwks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.cache.jwks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.cache.jwks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.cache.jwks>['delete']>[1]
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
    const mutationDefaults = getDeleteTykCacheJwksApiIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykCacheJwksMutationKey() {
  return ['tyk', '/tyk/cache/jwks', 'DELETE'] as const
}

export function getDeleteTykCacheJwksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.cache.jwks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.cache.jwks.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tyk.cache.jwks.delete>[0]
      options?: Parameters<typeof client.tyk.cache.jwks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykCacheJwksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.cache.jwks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykCacheJwks<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.cache.jwks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tyk.cache.jwks.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.tyk.cache.jwks.delete>[0]
            options?: Parameters<typeof client.tyk.cache.jwks.delete>[1]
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
    const mutationDefaults = getDeleteTykCacheJwksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykCertsQueryKey(options?: Parameters<typeof client.tyk.certs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/certs', keyArgs] as const
}

export function getTykCertsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.certs.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.certs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykCertsQueryKey>
  >({
    queryKey: getTykCertsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.certs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykCerts<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.certs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykCertsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.certs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykCertsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTykCertsMutationKey() {
  return ['tyk', '/tyk/certs', 'POST'] as const
}

export function getPostTykCertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.certs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.certs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.certs.post>[0]
      options?: Parameters<typeof client.tyk.certs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykCertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.certs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykCerts<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.certs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.certs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.certs.post>[0]
            options?: Parameters<typeof client.tyk.certs.post>[1]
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
    const mutationDefaults = getPostTykCertsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykCertsCertIDQueryKey(params: Parameters<typeof client.tyk.certs>[0]) {
  return ['tyk', '/tyk/certs/{certID}', params] as const
}

export function getTykCertsCertIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.certs>[0],
  options?: Parameters<ReturnType<typeof client.tyk.certs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykCertsCertIDQueryKey>
  >({
    queryKey: getTykCertsCertIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk
        .certs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykCertsCertID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tyk.certs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykCertsCertIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.certs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykCertsCertIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteTykCertsCertIDMutationKey() {
  return ['tyk', '/tyk/certs/{certID}', 'DELETE'] as const
}

export function getDeleteTykCertsCertIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.certs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykCertsCertIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.certs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykCertsCertID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.certs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.certs>['delete']>[1]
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
    const mutationDefaults = getDeleteTykCertsCertIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTykDebugMutationKey() {
  return ['tyk', '/tyk/debug', 'POST'] as const
}

export function getPostTykDebugMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.debug.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.debug.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.debug.post>[0]
      options?: Parameters<typeof client.tyk.debug.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykDebugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.debug.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykDebug<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.debug.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.debug.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.debug.post>[0]
            options?: Parameters<typeof client.tyk.debug.post>[1]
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
    const mutationDefaults = getPostTykDebugMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykKeysQueryKey() {
  return ['tyk', '/tyk/keys'] as const
}

export function getTykKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykKeysQueryKey>
  >({
    queryKey: getTykKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykKeys<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTykKeysMutationKey() {
  return ['tyk', '/tyk/keys', 'POST'] as const
}

export function getPostTykKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.keys.post>[0]
      options?: Parameters<typeof client.tyk.keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.keys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.keys.post>[0]
            options?: Parameters<typeof client.tyk.keys.post>[1]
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
    const mutationDefaults = getPostTykKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykKeysKeyIDQueryKey(
  params: Parameters<typeof client.tyk.keys>[0],
  options?: Parameters<ReturnType<typeof client.tyk.keys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/keys/{keyID}', params, keyArgs] as const
}

export function getTykKeysKeyIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tyk.keys>[0],
  options?: Parameters<ReturnType<typeof client.tyk.keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykKeysKeyIDQueryKey>
  >({
    queryKey: getTykKeysKeyIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykKeysKeyID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tyk.keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykKeysKeyIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.keys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykKeysKeyIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTykKeysKeyIDMutationKey() {
  return ['tyk', '/tyk/keys/{keyID}', 'PUT'] as const
}

export function getPutTykKeysKeyIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.keys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.keys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTykKeysKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.keys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTykKeysKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.keys>['put']>[1]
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
    const mutationDefaults = getPutTykKeysKeyIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTykKeysKeyIDMutationKey() {
  return ['tyk', '/tyk/keys/{keyID}', 'POST'] as const
}

export function getPostTykKeysKeyIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.keys>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.keys>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykKeysKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.keys(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykKeysKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.keys>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.keys>['post']>[1]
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
    const mutationDefaults = getPostTykKeysKeyIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykKeysKeyIDMutationKey() {
  return ['tyk', '/tyk/keys/{keyID}', 'DELETE'] as const
}

export function getDeleteTykKeysKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykKeysKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.keys>['delete']>[1]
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
    const mutationDefaults = getDeleteTykKeysKeyIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTykKeysCreateMutationKey() {
  return ['tyk', '/tyk/keys/create', 'POST'] as const
}

export function getPostTykKeysCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.keys.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.keys.create.post>[0]
      options?: Parameters<typeof client.tyk.keys.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykKeysCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.keys.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykKeysCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.keys.create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.keys.create.post>[0]
            options?: Parameters<typeof client.tyk.keys.create.post>[1]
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
    const mutationDefaults = getPostTykKeysCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTykKeysPolicyKeyIDMutationKey() {
  return ['tyk', '/tyk/keys/policy/{keyID}', 'POST'] as const
}

export function getPostTykKeysPolicyKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys.policy>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.keys.policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.keys.policy>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykKeysPolicyKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.keys.policy(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykKeysPolicyKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys.policy>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.keys.policy>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.keys.policy>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.keys.policy>['post']>[1]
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
    const mutationDefaults = getPostTykKeysPolicyKeyIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTykKeysPreviewMutationKey() {
  return ['tyk', '/tyk/keys/preview', 'POST'] as const
}

export function getPostTykKeysPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.keys.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.keys.preview.post>[0]
      options?: Parameters<typeof client.tyk.keys.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykKeysPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.keys.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykKeysPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tyk.keys.preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.keys.preview.post>[0]
            options?: Parameters<typeof client.tyk.keys.preview.post>[1]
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
    const mutationDefaults = getPostTykKeysPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykOauthClientsApiIDQueryKey(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
) {
  return ['tyk', '/tyk/oauth/clients/{apiID}', params] as const
}

export function getTykOauthClientsApiIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  options?: Parameters<ReturnType<typeof client.tyk.oauth.clients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykOauthClientsApiIDQueryKey>
  >({
    queryKey: getTykOauthClientsApiIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.oauth
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykOauthClientsApiID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.oauth.clients>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykOauthClientsApiIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.oauth.clients>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTykOauthClientsApiIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTykOauthClientsApiIDKeyNameQueryKey(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
) {
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}', params, params2] as const
}

export function getTykOauthClientsApiIDKeyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykOauthClientsApiIDKeyNameQueryKey>
  >({
    queryKey: getTykOauthClientsApiIDKeyNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.oauth
        .clients(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykOauthClientsApiIDKeyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.oauth.clients>[0],
  params2: () => Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykOauthClientsApiIDKeyNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTykOauthClientsApiIDKeyNameQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutTykOauthClientsApiIDKeyNameMutationKey() {
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}', 'PUT'] as const
}

export function getPutTykOauthClientsApiIDKeyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTykOauthClientsApiIDKeyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.oauth.clients(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTykOauthClientsApiIDKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.oauth.clients>[0],
  params2: () => Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>[1]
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
    const mutationDefaults = getPutTykOauthClientsApiIDKeyNameMutationOptions<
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

export function getDeleteTykOauthClientsApiIDKeyNameMutationKey() {
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}', 'DELETE'] as const
}

export function getDeleteTykOauthClientsApiIDKeyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykOauthClientsApiIDKeyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.oauth.clients(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykOauthClientsApiIDKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.oauth.clients>[0],
  params2: () => Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']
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
    const mutationDefaults = getDeleteTykOauthClientsApiIDKeyNameMutationOptions<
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

export function getPutTykOauthClientsApiIDKeyNameRotateMutationKey() {
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}/rotate', 'PUT'] as const
}

export function getPutTykOauthClientsApiIDKeyNameRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTykOauthClientsApiIDKeyNameRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.oauth
        .clients(params)(params2)
        .rotate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTykOauthClientsApiIDKeyNameRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.oauth.clients>[0],
  params2: () => Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']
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
    const mutationDefaults = getPutTykOauthClientsApiIDKeyNameRotateMutationOptions<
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

export function getTykOauthClientsApiIDKeyNameTokensQueryKey(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}/tokens', params, params2, keyArgs] as const
}

export function getTykOauthClientsApiIDKeyNameTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients>[0],
  params2: Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykOauthClientsApiIDKeyNameTokensQueryKey>
  >({
    queryKey: getTykOauthClientsApiIDKeyNameTokensQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.oauth
        .clients(params)(params2)
        .tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykOauthClientsApiIDKeyNameTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.oauth.clients>[0],
  params2: () => Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykOauthClientsApiIDKeyNameTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTykOauthClientsApiIDKeyNameTokensQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTykOauthClientsApisAppIDQueryKey(
  params: Parameters<typeof client.tyk.oauth.clients.apis>[0],
  options?: Parameters<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/oauth/clients/apis/{appID}', params, keyArgs] as const
}

export function getTykOauthClientsApisAppIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.oauth.clients.apis>[0],
  options?: Parameters<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykOauthClientsApisAppIDQueryKey>
  >({
    queryKey: getTykOauthClientsApisAppIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.oauth.clients
        .apis(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykOauthClientsApisAppID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.oauth.clients.apis>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykOauthClientsApisAppIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTykOauthClientsApisAppIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostTykOauthClientsCreateMutationKey() {
  return ['tyk', '/tyk/oauth/clients/create', 'POST'] as const
}

export function getPostTykOauthClientsCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.clients.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.tyk.oauth.clients.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.oauth.clients.create.post>[0]
      options?: Parameters<typeof client.tyk.oauth.clients.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykOauthClientsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.oauth.clients.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykOauthClientsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.clients.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tyk.oauth.clients.create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.oauth.clients.create.post>[0]
            options?: Parameters<typeof client.tyk.oauth.clients.create.post>[1]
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
    const mutationDefaults = getPostTykOauthClientsCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykOauthRefreshKeyNameMutationKey() {
  return ['tyk', '/tyk/oauth/refresh/{keyName}', 'DELETE'] as const
}

export function getDeleteTykOauthRefreshKeyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.refresh>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.oauth.refresh>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.refresh>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[0]
      options: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykOauthRefreshKeyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.oauth.refresh(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykOauthRefreshKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.refresh>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.oauth.refresh>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.refresh>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[0]
            options: Parameters<ReturnType<typeof client.tyk.oauth.refresh>['delete']>[1]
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
    const mutationDefaults = getDeleteTykOauthRefreshKeyNameMutationOptions<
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

export function getPostTykOauthRevokeMutationKey() {
  return ['tyk', '/tyk/oauth/revoke', 'POST'] as const
}

export function getPostTykOauthRevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.oauth.revoke.post>[0]
      options?: Parameters<typeof client.tyk.oauth.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykOauthRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.oauth.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tyk.oauth.revoke.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.oauth.revoke.post>[0]
            options?: Parameters<typeof client.tyk.oauth.revoke.post>[1]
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
    const mutationDefaults = getPostTykOauthRevokeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTykOauthRevokeAllMutationKey() {
  return ['tyk', '/tyk/oauth/revoke_all', 'POST'] as const
}

export function getPostTykOauthRevokeAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.revoke_all.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.oauth.revoke_all.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.oauth.revoke_all.post>[0]
      options?: Parameters<typeof client.tyk.oauth.revoke_all.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykOauthRevokeAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.oauth.revoke_all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykOauthRevokeAll<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.revoke_all.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tyk.oauth.revoke_all.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.oauth.revoke_all.post>[0]
            options?: Parameters<typeof client.tyk.oauth.revoke_all.post>[1]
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
    const mutationDefaults = getPostTykOauthRevokeAllMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykOauthTokensMutationKey() {
  return ['tyk', '/tyk/oauth/tokens', 'DELETE'] as const
}

export function getDeleteTykOauthTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.oauth.tokens.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tyk.oauth.tokens.delete>[0]
      options: Parameters<typeof client.tyk.oauth.tokens.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykOauthTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.oauth.tokens.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykOauthTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.tyk.oauth.tokens.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.tyk.oauth.tokens.delete>[0]
            options: Parameters<typeof client.tyk.oauth.tokens.delete>[1]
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
    const mutationDefaults = getDeleteTykOauthTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykOrgKeysQueryKey(options?: Parameters<typeof client.tyk.org.keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/org/keys', keyArgs] as const
}

export function getTykOrgKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.org.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.org.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykOrgKeysQueryKey>
  >({
    queryKey: getTykOrgKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.org.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykOrgKeys<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.org.keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykOrgKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.org.keys.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykOrgKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTykOrgKeysKeyIDQueryKey(
  params: Parameters<typeof client.tyk.org.keys>[0],
  options?: Parameters<ReturnType<typeof client.tyk.org.keys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/org/keys/{keyID}', params, keyArgs] as const
}

export function getTykOrgKeysKeyIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.org.keys>[0],
  options?: Parameters<ReturnType<typeof client.tyk.org.keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykOrgKeysKeyIDQueryKey>
  >({
    queryKey: getTykOrgKeysKeyIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.org
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykOrgKeysKeyID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.org.keys>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykOrgKeysKeyIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.org.keys>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykOrgKeysKeyIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTykOrgKeysKeyIDMutationKey() {
  return ['tyk', '/tyk/org/keys/{keyID}', 'PUT'] as const
}

export function getPutTykOrgKeysKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.org.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTykOrgKeysKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.org.keys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.org.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.org.keys>['put']>[1]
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
    const mutationDefaults = getPutTykOrgKeysKeyIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTykOrgKeysKeyIDMutationKey() {
  return ['tyk', '/tyk/org/keys/{keyID}', 'POST'] as const
}

export function getPostTykOrgKeysKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.org.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykOrgKeysKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.org.keys(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.org.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.org.keys>['post']>[1]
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
    const mutationDefaults = getPostTykOrgKeysKeyIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykOrgKeysKeyIDMutationKey() {
  return ['tyk', '/tyk/org/keys/{keyID}', 'DELETE'] as const
}

export function getDeleteTykOrgKeysKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.org.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykOrgKeysKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.org.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.org.keys>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.org.keys>['delete']>[1]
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
    const mutationDefaults = getDeleteTykOrgKeysKeyIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykPoliciesQueryKey() {
  return ['tyk', '/tyk/policies'] as const
}

export function getTykPoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.policies.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykPoliciesQueryKey>
  >({
    queryKey: getTykPoliciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.policies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykPoliciesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.policies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykPoliciesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTykPoliciesMutationKey() {
  return ['tyk', '/tyk/policies', 'POST'] as const
}

export function getPostTykPoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.policies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tyk.policies.post>[0]
      options?: Parameters<typeof client.tyk.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTykPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTykPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.policies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.policies.post>[0]
            options?: Parameters<typeof client.tyk.policies.post>[1]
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
    const mutationDefaults = getPostTykPoliciesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykPoliciesPolIDQueryKey(params: Parameters<typeof client.tyk.policies>[0]) {
  return ['tyk', '/tyk/policies/{polID}', params] as const
}

export function getTykPoliciesPolIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tyk.policies>[0],
  options?: Parameters<ReturnType<typeof client.tyk.policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTykPoliciesPolIDQueryKey>
  >({
    queryKey: getTykPoliciesPolIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk
        .policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTykPoliciesPolID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.tyk.policies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTykPoliciesPolIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.policies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykPoliciesPolIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutTykPoliciesPolIDMutationKey() {
  return ['tyk', '/tyk/policies/{polID}', 'PUT'] as const
}

export function getPutTykPoliciesPolIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tyk.policies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.policies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTykPoliciesPolIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutTykPoliciesPolID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tyk.policies>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.policies>['put']>[1]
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
    const mutationDefaults = getPutTykPoliciesPolIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTykPoliciesPolIDMutationKey() {
  return ['tyk', '/tyk/policies/{polID}', 'DELETE'] as const
}

export function getDeleteTykPoliciesPolIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tyk.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTykPoliciesPolIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tyk.policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTykPoliciesPolID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tyk.policies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tyk.policies>['delete']>[1]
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
    const mutationDefaults = getDeleteTykPoliciesPolIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykReloadQueryKey(options?: Parameters<typeof client.tyk.reload.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/reload', keyArgs] as const
}

export function getTykReloadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.reload.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykReloadQueryKey>
  >({
    queryKey: getTykReloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.reload.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykReload<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykReloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.reload.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykReloadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTykReloadGroupQueryKey() {
  return ['tyk', '/tyk/reload/group'] as const
}

export function getTykReloadGroupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.group.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.reload.group.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykReloadGroupQueryKey>
  >({
    queryKey: getTykReloadGroupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.reload.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykReloadGroup<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.group.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykReloadGroupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.reload.group.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykReloadGroupQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostListenPathTykBatchMutationKey() {
  return ['{listen_path}', '/{listen_path}/tyk/batch', 'POST'] as const
}

export function getPostListenPathTykBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['tyk']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['tyk']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListenPathTykBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).tyk.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListenPathTykBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['tyk']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['tyk']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['tyk']['batch']['post']>[1]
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
    const mutationDefaults = getPostListenPathTykBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTykSchemaQueryKey(options?: Parameters<typeof client.tyk.schema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/schema', keyArgs] as const
}

export function getTykSchemaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.tyk.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTykSchemaQueryKey>
  >({
    queryKey: getTykSchemaQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tyk.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTykSchema<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.schema.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTykSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTykSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
