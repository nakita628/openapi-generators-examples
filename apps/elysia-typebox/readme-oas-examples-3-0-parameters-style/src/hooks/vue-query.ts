import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getCookiesQueryOptions(options?: Parameters<typeof client.cookies.get>[0]) {
  return {
    queryKey: getCookiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.cookies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCookies<
  TData = Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
          ReturnType<typeof getCookiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCookiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.cookies.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCookiesFormNonExplodedQueryKey() {
  return ['cookies#formNonExploded', '/cookies#formNonExploded'] as const
}

export function getCookiesFormNonExplodedQueryOptions(
  options?: Parameters<(typeof client)['cookies#formNonExploded']['get']>[0],
) {
  return {
    queryKey: getCookiesFormNonExplodedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['cookies#formNonExploded'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCookiesFormNonExploded<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCookiesFormNonExplodedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cookies#formNonExploded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCookiesFormNonExplodedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['cookies#formNonExploded'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCookiesFormExplodedQueryKey() {
  return ['cookies#formExploded', '/cookies#formExploded'] as const
}

export function getCookiesFormExplodedQueryOptions(
  options?: Parameters<(typeof client)['cookies#formExploded']['get']>[0],
) {
  return {
    queryKey: getCookiesFormExplodedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['cookies#formExploded'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCookiesFormExploded<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCookiesFormExplodedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['cookies#formExploded']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCookiesFormExplodedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['cookies#formExploded'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnythingHeadersQueryKey() {
  return ['anything', '/anything/headers'] as const
}

export function getAnythingHeadersQueryOptions(
  options?: Parameters<typeof client.anything.headers.get>[0],
) {
  return {
    queryKey: getAnythingHeadersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.headers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingHeaders<
  TData = Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
          ReturnType<typeof getAnythingHeadersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.headers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingHeadersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.headers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnythingHeadersSimpleQueryKey() {
  return ['anything', '/anything/headers/simple'] as const
}

export function getAnythingHeadersSimpleQueryOptions(
  options?: Parameters<typeof client.anything.headers.simple.get>[0],
) {
  return {
    queryKey: getAnythingHeadersSimpleQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.headers.simple.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingHeadersSimple<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingHeadersSimpleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.headers.simple.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingHeadersSimpleQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.headers.simple.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostAnythingHeadersSimple<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingHeadersSimpleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingPathPrimitiveArrayObjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0]>,
) {
  return [
    'anything',
    '/anything/path/{primitive}/{array}/{object}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnythingPathPrimitiveArrayObjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnythingPathPrimitiveArrayObjectQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything
        .path(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingPathPrimitiveArrayObject<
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
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingPathPrimitiveArrayObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnythingPathPrimitiveArrayObjectQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything
          .path(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnythingPathMatrixPrimitiveArrayObjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.matrix>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.matrix>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0]
  >,
) {
  return [
    'anything',
    '/anything/path/matrix/{primitive}/{array}/{object}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnythingPathMatrixPrimitiveArrayObjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.matrix>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.matrix>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnythingPathMatrixPrimitiveArrayObjectQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.path
        .matrix(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingPathMatrixPrimitiveArrayObject<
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
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.matrix>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.matrix>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingPathMatrixPrimitiveArrayObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnythingPathMatrixPrimitiveArrayObjectQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.path
          .matrix(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.matrix>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.matrix>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0]
  >,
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
        .matrix(toValue(params))(toValue(params2))(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingPathMatrixPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.matrix>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.matrix>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingPathMatrixPrimitiveArrayObjectMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingPathLabelPrimitiveArrayObjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.label>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.label>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0]
  >,
) {
  return [
    'anything',
    '/anything/path/label/{primitive}/{array}/{object}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnythingPathLabelPrimitiveArrayObjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.label>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.label>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnythingPathLabelPrimitiveArrayObjectQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.path
        .label(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingPathLabelPrimitiveArrayObject<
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
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.label>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.label>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingPathLabelPrimitiveArrayObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnythingPathLabelPrimitiveArrayObjectQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.path
          .label(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.label>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.label>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0]
  >,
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
        .label(toValue(params))(toValue(params2))(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingPathLabelPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.label>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.label>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingPathLabelPrimitiveArrayObjectMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingPathSimplePrimitiveArrayObjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.simple>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.simple>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0]
  >,
) {
  return [
    'anything',
    '/anything/path/simple/{primitive}/{array}/{object}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAnythingPathSimplePrimitiveArrayObjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.simple>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.simple>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnythingPathSimplePrimitiveArrayObjectQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.path
        .simple(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingPathSimplePrimitiveArrayObject<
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
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.simple>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.simple>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingPathSimplePrimitiveArrayObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnythingPathSimplePrimitiveArrayObjectQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.path
          .simple(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.simple>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.simple>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0]
  >,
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
        .simple(toValue(params))(toValue(params2))(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingPathSimplePrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.anything.path.simple>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.anything.path.simple>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingPathSimplePrimitiveArrayObjectMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingQueryQueryKey(
  options?: Parameters<typeof client.anything.query.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query', keyArgs] as const
}

export function getAnythingQueryQueryOptions(
  options?: Parameters<typeof client.anything.query.get>[0],
) {
  return {
    queryKey: getAnythingQueryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingQuery<
  TData = Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
          ReturnType<typeof getAnythingQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingQueryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.query.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnythingQueryFormQueryKey(
  options?: Parameters<typeof client.anything.query.form.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/form', keyArgs] as const
}

export function getAnythingQueryFormQueryOptions(
  options?: Parameters<typeof client.anything.query.form.get>[0],
) {
  return {
    queryKey: getAnythingQueryFormQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.query.form.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingQueryForm<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.form.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.query.form.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.anything.query.form.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingQueryFormQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.form.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingQueryFormQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.query.form.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostAnythingQueryForm<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingQueryFormMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnythingQuerySpaceDelimitedQueryKey(
  options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/spaceDelimited', keyArgs] as const
}

export function getAnythingQuerySpaceDelimitedQueryOptions(
  options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0],
) {
  return {
    queryKey: getAnythingQuerySpaceDelimitedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.query.spaceDelimited.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingQuerySpaceDelimited<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingQuerySpaceDelimitedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingQuerySpaceDelimitedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.query.spaceDelimited.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnythingQueryPipeDelimitedQueryKey(
  options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/pipeDelimited', keyArgs] as const
}

export function getAnythingQueryPipeDelimitedQueryOptions(
  options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0],
) {
  return {
    queryKey: getAnythingQueryPipeDelimitedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.query.pipeDelimited.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingQueryPipeDelimited<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingQueryPipeDelimitedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingQueryPipeDelimitedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.query.pipeDelimited.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnythingQueryDeepObjectQueryKey(
  options?: Parameters<typeof client.anything.query.deepObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/deepObject', keyArgs] as const
}

export function getAnythingQueryDeepObjectQueryOptions(
  options?: Parameters<typeof client.anything.query.deepObject.get>[0],
) {
  return {
    queryKey: getAnythingQueryDeepObjectQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.anything.query.deepObject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnythingQueryDeepObject<
  TData = Extract<
    Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.deepObject.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnythingQueryDeepObjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.query.deepObject.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnythingQueryDeepObjectQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.anything.query.deepObject.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostAnythingFormData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingFormDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutAnythingFormDataForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnythingFormDataFormMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAnythingFormDataForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingFormDataFormMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAnythingFormDataSpaceDelimited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingFormDataSpaceDelimitedMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAnythingFormDataPipeDelimited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingFormDataPipeDelimitedMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAnythingFormDataDeepObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingFormDataDeepObjectMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
