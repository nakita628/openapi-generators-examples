import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getCookiesKey() {
  return ['cookies'] as const
}

export function getCookiesFormExplodedKey() {
  return ['cookies#formExploded'] as const
}

export function getCookiesFormNonExplodedKey() {
  return ['cookies#formNonExploded'] as const
}

export function getCookiesQueryKey() {
  return ['cookies', '/cookies'] as const
}

export function getCookiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(options?: Parameters<typeof client.cookies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesQueryKey>
  >({
    queryKey: getCookiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cookies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCookies<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCookiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCookiesFormNonExplodedQueryKey() {
  return ['cookies#formNonExploded', '/cookies#formNonExploded'] as const
}

export function getCookiesFormNonExplodedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cookies#formNonExploded']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesFormNonExplodedQueryKey>
  >({
    queryKey: getCookiesFormNonExplodedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cookies#formNonExploded'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCookiesFormNonExploded<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesFormNonExplodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cookies#formNonExploded']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCookiesFormNonExplodedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCookiesFormExplodedQueryKey() {
  return ['cookies#formExploded', '/cookies#formExploded'] as const
}

export function getCookiesFormExplodedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['cookies#formExploded']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCookiesFormExplodedQueryKey>
  >({
    queryKey: getCookiesFormExplodedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['cookies#formExploded'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCookiesFormExploded<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCookiesFormExplodedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cookies#formExploded']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCookiesFormExplodedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAnythingHeadersQueryKey() {
  return ['anything', '/anything/headers'] as const
}

export function getAnythingHeadersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.headers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingHeadersQueryKey>
  >({
    queryKey: getAnythingHeadersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.headers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingHeaders<
  TData = Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingHeadersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.headers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingHeadersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAnythingHeadersSimpleQueryKey() {
  return ['anything', '/anything/headers/simple'] as const
}

export function getAnythingHeadersSimpleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.headers.simple.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingHeadersSimpleQueryKey>
  >({
    queryKey: getAnythingHeadersSimpleQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.headers.simple.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingHeadersSimple<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingHeadersSimpleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.headers.simple.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingHeadersSimpleQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAnythingHeadersSimpleMutationKey() {
  return ['anything', '/anything/headers/simple', 'POST'] as const
}

export function getPostAnythingHeadersSimpleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.headers.simple.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.headers.simple.post>[0]
      options?: Parameters<typeof client.anything.headers.simple.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingHeadersSimpleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.headers.simple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingHeadersSimple<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.headers.simple.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.anything.headers.simple.post>[0]
          options?: Parameters<typeof client.anything.headers.simple.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingHeadersSimpleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnythingPathPrimitiveArrayObjectQueryKey(
  params: Parameters<typeof client.anything.path>[0],
  params2: Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
) {
  return [
    'anything',
    '/anything/path/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function getAnythingPathPrimitiveArrayObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path>[0],
  params2: Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingPathPrimitiveArrayObjectQueryKey>
  >({
    queryKey: getAnythingPathPrimitiveArrayObjectQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything
        .path(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingPathPrimitiveArrayObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anything.path>[0],
  params2: () => Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathPrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnythingPathPrimitiveArrayObjectQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAnythingPathMatrixPrimitiveArrayObjectQueryKey(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
) {
  return [
    'anything',
    '/anything/path/matrix/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function getAnythingPathMatrixPrimitiveArrayObjectQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingPathMatrixPrimitiveArrayObjectQueryKey>
  >({
    queryKey: getAnythingPathMatrixPrimitiveArrayObjectQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.path
        .matrix(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingPathMatrixPrimitiveArrayObject<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anything.path.matrix>[0],
  params2: () => Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathMatrixPrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnythingPathMatrixPrimitiveArrayObjectQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAnythingPathMatrixPrimitiveArrayObjectMutationKey() {
  return ['anything', '/anything/path/matrix/{primitive}/{array}/{object}', 'POST'] as const
}

export function getPostAnythingPathMatrixPrimitiveArrayObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingPathMatrixPrimitiveArrayObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.path
        .matrix(params)(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingPathMatrixPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.anything.path.matrix>[0],
  params2: () => Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingPathMatrixPrimitiveArrayObjectMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnythingPathLabelPrimitiveArrayObjectQueryKey(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
) {
  return [
    'anything',
    '/anything/path/label/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function getAnythingPathLabelPrimitiveArrayObjectQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingPathLabelPrimitiveArrayObjectQueryKey>
  >({
    queryKey: getAnythingPathLabelPrimitiveArrayObjectQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.path
        .label(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingPathLabelPrimitiveArrayObject<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anything.path.label>[0],
  params2: () => Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathLabelPrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnythingPathLabelPrimitiveArrayObjectQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAnythingPathLabelPrimitiveArrayObjectMutationKey() {
  return ['anything', '/anything/path/label/{primitive}/{array}/{object}', 'POST'] as const
}

export function getPostAnythingPathLabelPrimitiveArrayObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingPathLabelPrimitiveArrayObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.path
        .label(params)(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingPathLabelPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.anything.path.label>[0],
  params2: () => Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingPathLabelPrimitiveArrayObjectMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnythingPathSimplePrimitiveArrayObjectQueryKey(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
) {
  return [
    'anything',
    '/anything/path/simple/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function getAnythingPathSimplePrimitiveArrayObjectQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingPathSimplePrimitiveArrayObjectQueryKey>
  >({
    queryKey: getAnythingPathSimplePrimitiveArrayObjectQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.path
        .simple(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingPathSimplePrimitiveArrayObject<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anything.path.simple>[0],
  params2: () => Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingPathSimplePrimitiveArrayObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnythingPathSimplePrimitiveArrayObjectQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostAnythingPathSimplePrimitiveArrayObjectMutationKey() {
  return ['anything', '/anything/path/simple/{primitive}/{array}/{object}', 'POST'] as const
}

export function getPostAnythingPathSimplePrimitiveArrayObjectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingPathSimplePrimitiveArrayObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.path
        .simple(params)(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingPathSimplePrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.anything.path.simple>[0],
  params2: () => Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingPathSimplePrimitiveArrayObjectMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnythingQueryQueryKey(
  options?: Parameters<typeof client.anything.query.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query', keyArgs] as const
}

export function getAnythingQueryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryQueryKey>
  >({
    queryKey: getAnythingQueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingQuery<
  TData = Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingQueryQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAnythingQueryFormQueryKey(
  options?: Parameters<typeof client.anything.query.form.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/form', keyArgs] as const
}

export function getAnythingQueryFormQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.form.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.query.form.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.query.form.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryFormQueryKey>
  >({
    queryKey: getAnythingQueryFormQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.form.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingQueryForm<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.form.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.form.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryFormQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.form.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingQueryFormQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAnythingQueryFormMutationKey() {
  return ['anything', '/anything/query/form', 'POST'] as const
}

export function getPostAnythingQueryFormMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.query.form.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.query.form.post>[0]
      options?: Parameters<typeof client.anything.query.form.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingQueryFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.query.form.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingQueryForm<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.form.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.anything.query.form.post>[0]
          options?: Parameters<typeof client.anything.query.form.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingQueryFormMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnythingQuerySpaceDelimitedQueryKey(
  options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/spaceDelimited', keyArgs] as const
}

export function getAnythingQuerySpaceDelimitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQuerySpaceDelimitedQueryKey>
  >({
    queryKey: getAnythingQuerySpaceDelimitedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.spaceDelimited.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingQuerySpaceDelimited<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQuerySpaceDelimitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingQuerySpaceDelimitedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAnythingQueryPipeDelimitedQueryKey(
  options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/pipeDelimited', keyArgs] as const
}

export function getAnythingQueryPipeDelimitedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryPipeDelimitedQueryKey>
  >({
    queryKey: getAnythingQueryPipeDelimitedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.pipeDelimited.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingQueryPipeDelimited<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryPipeDelimitedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingQueryPipeDelimitedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAnythingQueryDeepObjectQueryKey(
  options?: Parameters<typeof client.anything.query.deepObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/deepObject', keyArgs] as const
}

export function getAnythingQueryDeepObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.deepObject.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.query.deepObject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingQueryDeepObjectQueryKey>
  >({
    queryKey: getAnythingQueryDeepObjectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.query.deepObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingQueryDeepObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.deepObject.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingQueryDeepObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.deepObject.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingQueryDeepObjectQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostAnythingFormDataMutationKey() {
  return ['anything', '/anything/form-data', 'POST'] as const
}

export function getPostAnythingFormDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingFormDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingFormData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['post']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingFormDataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutAnythingFormDataFormMutationKey() {
  return ['anything', '/anything/form-data/form', 'PUT'] as const
}

export function getPutAnythingFormDataFormMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['form']['put']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['form']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingFormDataFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].form.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutAnythingFormDataForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['form']['put']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['form']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAnythingFormDataFormMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAnythingFormDataFormMutationKey() {
  return ['anything', '/anything/form-data/form', 'POST'] as const
}

export function getPostAnythingFormDataFormMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['form']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['form']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingFormDataFormMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].form.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingFormDataForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['form']['post']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['form']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingFormDataFormMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAnythingFormDataSpaceDelimitedMutationKey() {
  return ['anything', '/anything/form-data/spaceDelimited', 'POST'] as const
}

export function getPostAnythingFormDataSpaceDelimitedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingFormDataSpaceDelimitedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].spaceDelimited.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingFormDataSpaceDelimited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingFormDataSpaceDelimitedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAnythingFormDataPipeDelimitedMutationKey() {
  return ['anything', '/anything/form-data/pipeDelimited', 'POST'] as const
}

export function getPostAnythingFormDataPipeDelimitedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingFormDataPipeDelimitedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].pipeDelimited.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingFormDataPipeDelimited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingFormDataPipeDelimitedMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAnythingFormDataDeepObjectMutationKey() {
  return ['anything', '/anything/form-data/deepObject', 'POST'] as const
}

export function getPostAnythingFormDataDeepObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['form-data']['deepObject']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['deepObject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingFormDataDeepObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['form-data'].deepObject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingFormDataDeepObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.anything)['form-data']['deepObject']['post']>[0]
          options?: Parameters<(typeof client.anything)['form-data']['deepObject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingFormDataDeepObjectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
